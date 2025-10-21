// jobs/processInvestments.ts
import { db } from "@/db";
import { investments, balances, investmentPlans } from "@/db/schema";
import { eq, lt, and, sql } from "drizzle-orm";
import { InferModel } from "drizzle-orm";
import cron from 'node-cron';

type Investment = InferModel<typeof investments>;

export async function processInvestmentProfits() {
  const activeInvestments = await db.select()
    .from(investments)
    .where(
      and(
        eq(investments.status, 'active'),
        lt(investments.lastProfitPaidAt ?? new Date(0), new Date())
      )
    );

  for (const investment of activeInvestments) {
    try {
      // Get investment plan details
      const plan = await db.select()
        .from(investmentPlans)
        .where(eq(investmentPlans.id, investment.planId))
        .limit(1);

      if (!plan[0]) {
        console.error(`Plan not found for investment ${investment.id}`);
        continue;
      }

      await db.transaction(async (tx) => {
        // Get current balance
        const userBalance = await tx.select()
          .from(balances)
          .where(eq(balances.userId, investment.userId))
          .limit(1);

        if (!userBalance[0]) {
          throw new Error(`Balance not found for user ${investment.userId}`);
        }

        // Calculate daily profit
        const investmentAmount = parseFloat(investment.amount.toString());
        const roiPercentage = parseFloat(plan[0].roiPercentage.toString());
        const dailyProfit = investmentAmount * (roiPercentage / 100 / plan[0].durationInDays);

        // Update user balance
        const newBalance = parseFloat(userBalance[0].amount.toString()) + dailyProfit;
        await tx.update(balances)
          .set({ 
            amount: newBalance.toFixed(2),
            lastUpdated: new Date()
          })
          .where(eq(balances.userId, investment.userId));

        // Update investment
        const newProfitPaid = parseFloat(investment.profitPaid.toString()) + dailyProfit;
        const isCompleted = new Date() >= investment.endDate;

        await tx.update(investments)
          .set({
            profitPaid: newProfitPaid.toFixed(2),
            lastProfitPaidAt: new Date(),
            status: isCompleted ? 'completed' : 'active'
          })
          .where(eq(investments.id, investment.id));

        // Log the profit distribution
        console.log(`Processed profit for investment ${investment.id}: $${dailyProfit.toFixed(2)}`);
        
        // If investment is completed, notify user (implement your notification logic here)
        if (isCompleted) {
          console.log(`Investment ${investment.id} completed for user ${investment.userId}`);
          // Add notification logic here
        }
      });
    } catch (error) {
      console.error(`Failed to process investment ${investment.id}:`, error);
    }
  }
}

// Schedule the job to run every day at midnight
export function startInvestmentProcessor() {
  console.log('Starting investment processor...');
  
  // Run immediately on startup
  processInvestmentProfits().catch(error => {
    console.error('Failed to process investments:', error);
  });

  // Schedule daily runs
  cron.schedule('0 0 * * *', async () => {
    console.log('Running scheduled investment processing...');
    try {
      await processInvestmentProfits();
    } catch (error) {
      console.error('Failed to process investments:', error);
    }
  });
}

// Error recovery - process any missed payments
export async function processBacklogInvestments() {
  const missedInvestments = await db.select()
    .from(investments)
    .where(
      and(
        eq(investments.status, 'active'),
        lt(investments.lastProfitPaidAt ?? new Date(0), sql`DATE_SUB(NOW(), INTERVAL 1 DAY)`)
      )
    );

  for (const investment of missedInvestments) {
    // Calculate missed days
    const lastPaid = investment.lastProfitPaidAt ?? investment.startDate;
    const daysToProcess = Math.floor((new Date().getTime() - lastPaid.getTime()) / (1000 * 60 * 60 * 24));
    
    console.log(`Processing ${daysToProcess} missed days for investment ${investment.id}`);
    
    // Process each missed day
    for (let i = 0; i < daysToProcess; i++) {
      try {
        await processInvestmentProfits();
      } catch (error) {
        console.error(`Failed to process backlog for investment ${investment.id}:`, error);
      }
    }
  }
}

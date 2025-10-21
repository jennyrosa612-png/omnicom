// app/api/investments/claim-daily-profit/route.ts
import { db } from "@/db";
import { investments, balances, investmentPlans, users, transactions } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { eq, and } from "drizzle-orm";
import { Resend } from 'resend';
import { ClaimInvestmentEmail } from "@/emails/ClaimInvestmentEmail";
import { v4 as uuidv4 } from 'uuid';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
    try {
      const { userId } = await auth();
      if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
  
      const { investmentId } = await req.json();
      if (!investmentId) {
        return NextResponse.json({ error: 'Invalid request data' }, { status: 400 });
      }
  
      const investment = await db.select()
        .from(investments)
        .where(
          and(
            eq(investments.id, investmentId),
            eq(investments.userId, userId),
            eq(investments.status, 'active')
          )
        )
        .limit(1);
  
      if (investment.length === 0) {
        return NextResponse.json({ error: 'Active investment not found' }, { status: 404 });
      }
  
      const plan = await db.select()
        .from(investmentPlans)
        .where(eq(investmentPlans.id, investment[0].planId))
        .limit(1);
  
      if (plan.length === 0) {
        return NextResponse.json({ error: 'Investment plan not found' }, { status: 404 });
      }
  
      const dailyProfit = parseFloat(investment[0].amount.toString()) * (parseFloat(plan[0].roiPercentage.toString()) / 100);
  
      const result = await db.transaction(async (tx) => {
        const updatedInvestment = await tx.update(investments)
          .set({
            profitPaid: (parseFloat(investment[0].profitPaid.toString()) + dailyProfit).toFixed(2),
            lastProfitPaidAt: new Date(),
            updatedAt: new Date()
          })
          .where(eq(investments.id, investmentId))
          .returning();

        const userBalance = await tx.select().from(balances).where(eq(balances.userId, userId)).limit(1);
        
        if (userBalance.length === 0) {
          throw new Error('User balance not found');
        }

        await tx.update(balances)
          .set({
            amount: (parseFloat(userBalance[0].amount.toString()) + dailyProfit).toFixed(2),
            lastUpdated: new Date()
          })
          .where(eq(balances.userId, userId));

        // Create transaction record for the daily profit claim
        await tx.insert(transactions).values({
          id: uuidv4(),
          userId: userId,
          description: `Daily profit claimed from ${plan[0].name} investment`,
          amount: dailyProfit.toFixed(2),
          type: 'profit_claim',
          status: 'successful',
          reference: `INV-${investmentId}-PROFIT-${Date.now()}`,
          transactionDate: new Date(),
          createdAt: new Date(),
          updatedAt: new Date()
        });
  
        return { dailyProfit, updatedInvestment: updatedInvestment[0] };
      });
  
      const user = await db.query.users.findFirst({
        where: eq(users.id, userId),
        columns: {
          email: true,
          firstName: true,
        }
      });
  
      if (user) {
        try {
          await Promise.all([
            resend.emails.send({
              from: 'noreply@omnicomfinance.ltd', // Updated to use verified domain without www
              to: user.email,
              subject: 'Daily Profit Claimed',
              react: ClaimInvestmentEmail({
                userFirstName: user.firstName || '',
                amount: investment[0].amount.toString(),
                planName: plan[0].name,
                investmentId: investment[0].id,
                dailyProfit: dailyProfit.toFixed(2),
                totalProfitPaid: result.updatedInvestment.profitPaid.toString()
              })
            }),
            resend.emails.send({
              from: 'noreply@omnicomfinance.ltd', // Updated to use verified domain without www
              to: process.env.ADMIN_EMAIL || 'noreply@omnicomfinance.ltd',
              subject: `Daily Profit Claimed - ${user.email}`,
              react: ClaimInvestmentEmail({
                userFirstName: user.firstName || '',
                amount: investment[0].amount.toString(),
                planName: plan[0].name,
                investmentId: investment[0].id,
                dailyProfit: dailyProfit.toFixed(2),
                totalProfitPaid: result.updatedInvestment.profitPaid.toString(),
                isAdminCopy: true
              })
            })
          ]);
        } catch (emailError) {
          console.error('Email sending failed:', emailError);
        }
      }
  
      return NextResponse.json({
        success: true,
        dailyProfit: result.dailyProfit,
        message: 'Daily profit claimed successfully'
      });
  
    } catch (error) {
      console.error('Claim daily profit error:', error);
      return NextResponse.json(
        { error: 'Failed to claim daily profit' }, 
        { status: 500 }
      );
    }
}

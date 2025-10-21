
import { db } from "@/db";
import { investments, balances, investmentPlans, users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from 'uuid';
import { eq, desc, and, gt } from "drizzle-orm";
import { Resend } from 'resend';
import { InvestmentEmail } from "@/emails/InvestmentEmail";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    } 

    const body = await req.json();
    const { planId, amount } = body;

    if (!planId || !amount || isNaN(amount)) {
      return NextResponse.json({ error: 'Invalid request data' }, { status: 400 });
    }

    const user = await db.query.users.findFirst({
      where: eq(users.id, userId),
      columns: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
      }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const plan = await db.select().from(investmentPlans).where(eq(investmentPlans.id, planId)).limit(1);

    if (!plan[0]) {
      return NextResponse.json({ error: 'Investment plan not found' }, { status: 404 });
    }

    const minAmount = parseFloat(plan[0].minimum.toString());
    const maxAmount = plan[0].maximum ? parseFloat(plan[0].maximum.toString()) : Infinity;
    
    if (amount < minAmount || amount > maxAmount) {
      return NextResponse.json({
        error: `Amount must be between ${minAmount} and ${maxAmount}`
      }, { status: 400 });
    }

    const userBalance = await db.select().from(balances).where(eq(balances.userId, userId)).limit(1);

    if (!userBalance[0] || parseFloat(userBalance[0].amount.toString()) < amount) {
      return NextResponse.json({ error: 'Insufficient balance' }, { status: 400 });
    }

    const result = await db.transaction(async (tx) => {
      await tx.update(balances)
        .set({
          amount: (parseFloat(userBalance[0].amount.toString()) - amount).toFixed(2),
          lastUpdated: new Date()
        })
        .where(eq(balances.userId, userId));

      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + plan[0].durationInDays);

      return await tx.insert(investments)
        .values({
          id: uuidv4(),
          userId,
          planId,
          amount: amount.toFixed(2),
          status: 'active',
          profitPaid: '0',
          startDate,
          endDate,
          createdAt: new Date(),
          updatedAt: new Date()
        })
        .returning();
    });

    try {
      await Promise.all([
        resend.emails.send({
           from: 'noreply@omnicomfinance.ltd',
          to: user.email,
          subject: 'Investment Created Successfully',
          react: InvestmentEmail({
            userFirstName: user.firstName || '',
            amount: amount.toString(),
            planName: plan[0].name,
            status: 'active',
            startDate: result[0].startDate.toLocaleString(),
            endDate: result[0].endDate.toLocaleString(),
            investmentId: result[0].id
          })
        }),
        resend.emails.send({
           from: 'noreply@omnicomfinance.ltd',
          to: process.env.ADMIN_EMAIL || 'noreply@omnicomfinance.ltd',
          subject: `New Investment Created - ${user.email}`,
          react: InvestmentEmail({
            userFirstName: user.firstName || '',
            amount: amount.toString(),
            planName: plan[0].name,
            status: 'active',
            startDate: result[0].startDate.toLocaleString(),
            endDate: result[0].endDate.toLocaleString(),
            investmentId: result[0].id,
            isAdminCopy: true
          })
        })
      ]);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
    }

    return NextResponse.json({
      success: true,
      investment: result[0],
      message: 'Investment created successfully'
    });

  } catch (error) {
    console.error('Investment error:', error);
    return NextResponse.json(
      { error: 'Failed to create investment' }, 
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userInvestments = await db.select()
      .from(investments)
      .where(eq(investments.userId, userId))
      .orderBy(desc(investments.createdAt));

    return NextResponse.json({
      success: true,
      investments: userInvestments
    });

  } catch (error) {
    console.error('Get investments error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch investments' }, 
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { investmentId } = await req.json();
    if (!investmentId) {
      return NextResponse.json({ error: 'Investment ID required' }, { status: 400 });
    }
    // Get the investment
    const investment = await db.query.investments.findFirst({
      where: eq(investments.id, investmentId),
    });
    if (!investment) {
      return NextResponse.json({ error: 'Investment not found' }, { status: 404 });
    }
    if (investment.status !== 'active') {
      return NextResponse.json({ error: 'Investment is not active' }, { status: 400 });
    }
    // Fetch plan to get totalProfitPercentage
    const plan = await db.query.investmentPlans.findFirst({
      where: eq(investmentPlans.id, investment.planId),
    });
    if (!plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
    }
    
    // Check if all required claims have been completed
    const totalProfitPercentage = parseFloat(plan.totalProfitPercentage);
    const durationInDays = plan.durationInDays;
    const investmentAmount = parseFloat(investment.amount);
    const totalProfit = (investmentAmount * totalProfitPercentage) / 100;
    const dailyProfit = totalProfit / durationInDays;
    const profitPaid = parseFloat(investment.profitPaid || '0');
    const claimedDays = Math.floor(profitPaid / dailyProfit);
    
    if (claimedDays < durationInDays) {
      return NextResponse.json({ 
        error: `All daily claims must be completed before payout. Claimed: ${claimedDays}/${durationInDays} days` 
      }, { status: 400 });
    }
    
    const profit = totalProfit;
    const totalPayout = parseFloat(investment.amount) + profit;
    // Update balance and investment
    await db.transaction(async (tx) => {
      // Update user balance
      const userBalance = await tx.query.balances.findFirst({ where: eq(balances.userId, userId) });
      const newBalance = userBalance ? parseFloat(userBalance.amount) + totalPayout : totalPayout;
      if (userBalance) {
        await tx.update(balances)
          .set({ amount: newBalance.toFixed(2), lastUpdated: new Date() })
          .where(eq(balances.userId, userId));
      } else {
        await tx.insert(balances).values({
          id: uuidv4(),
          userId,
          amount: newBalance.toFixed(2),
          lastUpdated: new Date(),
        });
      }
      // Mark investment as completed and set profitPaid
      await tx.update(investments)
        .set({ status: 'completed', profitPaid: profit.toFixed(2), updatedAt: new Date() })
        .where(eq(investments.id, investmentId));
    });
    return NextResponse.json({ success: true, message: 'Investment payout completed' });
  } catch (error) {
    console.error('Investment payout error:', error);
    return NextResponse.json({ error: 'Failed to payout investment' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { investmentId, claimAmount, isFinalClaim } = await req.json();
    if (!investmentId || !claimAmount) {
      return NextResponse.json({ error: 'Investment ID and claim amount required' }, { status: 400 });
    }
    
    // Get the investment with plan details
    const investment = await db.query.investments.findFirst({
      where: eq(investments.id, investmentId),
      with: {
        plan: true
      }
    });
    
    if (!investment) {
      return NextResponse.json({ error: 'Investment not found' }, { status: 404 });
    }

    // Check if investment is active
    if (investment.status !== 'active') {
      return NextResponse.json({ error: 'Investment is not active' }, { status: 400 });
    }

    // Check if enough time has passed since last claim (24 hours)
    // Allow immediate claim if no previous claim has been made
    if (investment.lastProfitPaidAt) {
      const lastClaim = new Date(investment.lastProfitPaidAt);
      const now = new Date();
      const timeDiff = now.getTime() - lastClaim.getTime();
      const hoursDiff = timeDiff / (1000 * 60 * 60);
      
      if (hoursDiff < 24) {
        return NextResponse.json({ 
          error: `You can only claim once every 24 hours. Next claim available in ${Math.ceil(24 - hoursDiff)} hours` 
        }, { status: 400 });
      }
    }

    // Update balance and investment
    await db.transaction(async (tx) => {
      // Update user balance
      const userBalance = await tx.query.balances.findFirst({ where: eq(balances.userId, userId) });
      const newBalance = userBalance ? parseFloat(userBalance.amount) + parseFloat(claimAmount) : parseFloat(claimAmount);
      
      if (userBalance) {
        await tx.update(balances)
          .set({ amount: newBalance.toFixed(2), lastUpdated: new Date() })
          .where(eq(balances.userId, userId));
      } else {
        await tx.insert(balances).values({
          id: uuidv4(),
          userId,
          amount: newBalance.toFixed(2),
          lastUpdated: new Date(),
        });
      }

      // If this is the final claim, mark investment as completed
      if (isFinalClaim) {
        await tx.update(investments)
          .set({ 
            status: 'completed',
            profitPaid: (parseFloat(investment.profitPaid) + parseFloat(claimAmount)).toFixed(2), 
            lastProfitPaidAt: new Date(), 
            updatedAt: new Date() 
          })
          .where(eq(investments.id, investmentId));
      } else {
        // Update investment's profitPaid and lastProfitPaidAt
        await tx.update(investments)
          .set({ 
            profitPaid: (parseFloat(investment.profitPaid) + parseFloat(claimAmount)).toFixed(2), 
            lastProfitPaidAt: new Date(), 
            updatedAt: new Date() 
          })
          .where(eq(investments.id, investmentId));
      }
    });

    const message = isFinalClaim 
      ? 'Final claim successful! Investment completed.' 
      : 'Daily profit claimed successfully';

    return NextResponse.json({ 
      success: true, 
      message,
      isFinalClaim,
      claimAmount: parseFloat(claimAmount)
    });
  } catch (error) {
    console.error('Claim daily profit error:', error);
    return NextResponse.json({ error: 'Failed to claim daily profit' }, { status: 500 });
  }
}





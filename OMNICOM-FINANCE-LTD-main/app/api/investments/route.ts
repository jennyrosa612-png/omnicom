// app/api/investments/route.ts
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





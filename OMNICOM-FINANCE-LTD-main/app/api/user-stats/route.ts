import { db } from "@/db";
import { investments, withdrawals, balances } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { eq, sum, count } from "drizzle-orm";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user balance
    const userBalance = await db.select({
      balance: balances.amount
    })
    .from(balances)
    .where(eq(balances.userId, userId))
    .limit(1);

    // Get total investments
    const totalInvestments = await db.select({
      total: sum(investments.amount),
      count: count(investments.id)
    })
    .from(investments)
    .where(eq(investments.userId, userId));

    // Get total withdrawals
    const totalWithdrawals = await db.select({
      total: sum(withdrawals.amount),
      count: count(withdrawals.id)
    })
    .from(withdrawals)
    .where(eq(withdrawals.userId, userId));

    return NextResponse.json({
      balance: userBalance[0]?.balance || '0',
      totalInvestments: totalInvestments[0]?.total || '0',
      investmentCount: totalInvestments[0]?.count || 0,
      totalWithdrawals: totalWithdrawals[0]?.total || '0',
      withdrawalCount: totalWithdrawals[0]?.count || 0
    });

  } catch (error) {
    console.error('Get user stats error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user statistics' }, 
      { status: 500 }
    );
  }
}
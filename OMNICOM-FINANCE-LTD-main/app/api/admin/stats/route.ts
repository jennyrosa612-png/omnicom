// app/api/admin/stats/route.ts
import { db } from "@/db";
import { users, deposits, withdrawals, investments } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { count, eq, sum } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [
      totalUsers,
      totalDeposits,
      totalWithdrawals,
      totalInvestments,
      totalInvestors
    ] = await Promise.all([
      db.select({ count: count() }).from(users),
      db.select({ total: sum(deposits.amount) })
        .from(deposits)
        .where(eq(deposits.status, 'successful')),
      db.select({ total: sum(withdrawals.amount) })
        .from(withdrawals)
        .where(eq(withdrawals.status, 'successful')),
      db.select({ total: sum(investments.amount) })
        .from(investments)
        .where(eq(investments.status, 'active')),
      db.select({ count: count() })
        .from(investments)
        .where(eq(investments.status, 'active'))
        .groupBy(investments.userId)
    ]);

    return NextResponse.json({
      totalUsers: totalUsers[0].count,
      totalDeposits: totalDeposits[0].total || 0,
      totalWithdrawals: totalWithdrawals[0].total || 0,
      totalInvestments: totalInvestments[0].total || 0,
      totalInvestors: totalInvestors.length,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

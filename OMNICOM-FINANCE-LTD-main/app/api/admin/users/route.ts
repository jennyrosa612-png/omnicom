// app/api/admin/users/route.ts
import { db } from "@/db";
import { users, balances } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { userId } = await auth();
    
    const admin = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (!admin || admin.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const allUsers = await db.query.users.findMany({
      orderBy: [desc(users.createdAt)],
    });

    // Fetch balances for all users
    const allBalances = await db.query.balances.findMany();
    // Map userId to balance
    const balanceMap = Object.fromEntries(allBalances.map(b => [b.userId, b.amount]));
    // Attach balance to each user
    const usersWithBalance = allUsers.map(u => ({ ...u, balance: balanceMap[u.id] || '0' }));

    return NextResponse.json(usersWithBalance);
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
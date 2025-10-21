// app/api/admin/withdrawals/route.ts
import { db } from "@/db";
import { withdrawals, users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 1. Check authentication
    const { userId } = await auth();
    if (!userId) {
      console.log("No userId found");
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Verify admin status
    const admin = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (!admin) {
      console.log("No admin found");
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (admin.role !== 'admin') {
      console.log("User is not admin");
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 3. Fetch withdrawals with explicit column selection
    const allWithdrawals = await db.select({
      id: withdrawals.id,
      amount: withdrawals.amount,
      type: withdrawals.type,
      status: withdrawals.status,
      createdAt: withdrawals.createdAt,
      userId: withdrawals.userId,
      user: {
        id: users.id,
        email: users.email,
      }
    })
    .from(withdrawals)
    .leftJoin(users, eq(withdrawals.userId, users.id))
    .orderBy(desc(withdrawals.createdAt));

    return NextResponse.json(allWithdrawals);
  } catch (error) {
    // Detailed error logging
    console.error('Detailed error:', {
      name: error.name,
      message: error.message,
      stack: error.stack
    });
    
    return NextResponse.json(
      { error: 'Internal Server Error', details: error.message },
      { status: 500 }
    );
  }
}

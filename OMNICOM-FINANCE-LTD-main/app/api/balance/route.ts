// app/api/balance/route.ts
import { db } from "@/db";
import { users, balances } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ synced: false }, { status: 401 });
    }

    const user = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const userBalance = await db.select()
      .from(balances)
      .where(eq(balances.userId, userId))
      .limit(1);

    return NextResponse.json({
      balance: userBalance[0]?.amount || '0',
      lastUpdated: userBalance[0]?.lastUpdated || new Date()
    });

  } catch (error) {
    console.error('Balance fetch error:', error);
    return NextResponse.json(
      { error: "Failed to fetch balance" }, 
      { status: 500 }
    );
  }
}

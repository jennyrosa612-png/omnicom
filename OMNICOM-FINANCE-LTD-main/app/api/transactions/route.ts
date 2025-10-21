// app/api/transactions/route.ts
import { db } from "@/db";
import { transactions, users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" }, 
        { status: 401 }
      );
    }

    const user = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const { description, amount, type, status } = await req.json();

    const newTransaction = await db.insert(transactions)
      .values({
        id: crypto.randomUUID(),
        userId,
        description,
        amount,
        type,
        status,
        transactionDate: new Date(),
      })
      .returning();

    return NextResponse.json(newTransaction[0]);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create transaction" }, 
      { status: 500 }
    );
  }
}

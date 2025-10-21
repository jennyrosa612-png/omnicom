// app/api/admin/users/[id]/balance/route.ts
import { db } from "@/db";
import { users, balances } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { userId } = await auth();
    const { amount } = await request.json();
    
    // Verify admin
    const admin = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (!admin || admin.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Update or create balance
    const existingBalance = await db.query.balances.findFirst({
      where: eq(balances.userId, params.id),
    });

    if (existingBalance) {
      await db
        .update(balances)
        .set({ 
          amount: amount,
          lastUpdated: new Date(),
        })
        .where(eq(balances.userId, params.id));
    } else {
      await db
        .insert(balances)
        .values({
          id: crypto.randomUUID(),
          userId: params.id,
          amount: amount,
          lastUpdated: new Date(),
        });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating balance:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

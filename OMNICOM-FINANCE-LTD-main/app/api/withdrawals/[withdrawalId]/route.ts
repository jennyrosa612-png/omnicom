// app/api/withdrawals/[withdrawalId]/route.ts
import { db } from "@/db";
import { withdrawals, users, paymentMethods } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { withdrawalId: string } }
) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const withdrawal = await db.query.withdrawals.findFirst({
      where: eq(withdrawals.id, params.withdrawalId),
      with: {
        user: {
          columns: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          }
        },
        paymentMethod: true
      }
    });

    if (!withdrawal) {
      return NextResponse.json({ error: "Withdrawal not found" }, { status: 404 });
    }

    // Check if user is admin or withdrawal owner
    const requestingUser = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (requestingUser?.role !== 'admin' && withdrawal.userId !== userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    return NextResponse.json(withdrawal);

  } catch (error) {
    console.error('Fetch withdrawal error:', error);
    return NextResponse.json(
      { error: "Failed to fetch withdrawal" },
      { status: 500 }
    );
  }
}

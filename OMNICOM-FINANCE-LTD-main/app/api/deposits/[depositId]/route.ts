// app/api/deposits/[depositId]/route.ts
import { db } from "@/db";
import { deposits, users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { depositId: string } }
) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" }, 
        { status: 401 }
      );
    }

    const deposit = await db.query.deposits.findFirst({
      where: eq(deposits.id, params.depositId),
      with: {
        user: {
          columns: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            profileImageUrl: true,
          }
        }
      }
    });

    if (!deposit) {
      return NextResponse.json(
        { error: "Deposit not found" }, 
        { status: 404 }
      );
    }

    // Check if user is admin or deposit owner
    const requestingUser = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (requestingUser?.role !== 'admin' && deposit.userId !== userId) {
      return NextResponse.json(
        { error: "Unauthorized" }, 
        { status: 403 }
      );
    }

    return NextResponse.json(deposit);

  } catch (error) {
    console.error('Fetch deposit error:', error);
    return NextResponse.json(
      { error: "Failed to fetch deposit" }, 
      { status: 500 }
    );
  }
}

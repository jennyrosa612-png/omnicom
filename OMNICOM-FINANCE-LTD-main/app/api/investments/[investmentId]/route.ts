// app/api/investments/[investmentId]/route.ts
import { db } from "@/db";
import { investments, users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { investmentId: string } }
) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const investment = await db.query.investments.findFirst({
      where: eq(investments.id, params.investmentId),
      with: {
        user: {
          columns: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          }
        },
        plan: true
      }
    });

    if (!investment) {
      return NextResponse.json({ error: "Investment not found" }, { status: 404 });
    }

    // Check if user is admin or investment owner
    const requestingUser = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (requestingUser?.role !== 'admin' && investment.userId !== userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    return NextResponse.json(investment);

  } catch (error) {
    console.error('Fetch investment error:', error);
    return NextResponse.json(
      { error: "Failed to fetch investment" },
      { status: 500 }
    );
  }
}

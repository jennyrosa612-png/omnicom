// app/api/investments/active/route.ts
import { db } from "@/db";
import { investments } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { eq, and, gt } from "drizzle-orm";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const activeInvestment = await db.query.investments.findFirst({
      where: and(
          eq(investments.userId, userId),
          eq(investments.status, 'active'),
          gt(investments.endDate, new Date())
      ),
      with: {
        plan: true
      }
    });

    return NextResponse.json({
      activeInvestment: activeInvestment || null
    });

  } catch (error) {
    console.error('Get active investment error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch active investment' }, 
      { status: 500 }
    );
  }
}

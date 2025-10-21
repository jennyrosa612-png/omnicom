// app/api/admin/investments/route.ts
import { db } from "@/db";
import { investments, users, investmentPlans } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 1. Authenticate user
    const { userId } = await auth();
    if (!userId) {
      console.log("No userId found");
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Verify admin status
    const admin = await db.query.users.findFirst({
      where: eq(users.id, userId),
      columns: {
        id: true,
        role: true
      }
    });

    if (!admin || admin.role !== 'admin') {
      console.log("User is not admin");
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 3. Fetch all users with their investments and plans
    const usersWithInvestments = await db.select({
      id: users.id,
      email: users.email,
      firstName: users.firstName,
      lastName: users.lastName,
      profileImageUrl: users.profileImageUrl,
      investments: {
        id: investments.id,
        amount: investments.amount,
        status: investments.status,
        createdAt: investments.createdAt,
        startDate: investments.startDate,
        endDate: investments.endDate,
        profitPaid: investments.profitPaid,
        plan: {
          id: investmentPlans.id,
          name: investmentPlans.name,
          roiPercentage: investmentPlans.roiPercentage,
        }
      }
    })
    .from(users)
    .leftJoin(investments, eq(users.id, investments.userId))
    .leftJoin(investmentPlans, eq(investments.planId, investmentPlans.id))
    .orderBy(desc(users.createdAt));

    return NextResponse.json({
      success: true,
      users: usersWithInvestments
    });

  } catch (error) {
    console.error('Detailed error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Internal Server Error',
        message: error.message 
      }, 
      { status: 500 }
    );
  }
}

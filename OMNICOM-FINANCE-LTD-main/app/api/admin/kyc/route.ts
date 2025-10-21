// app/api/admin/kyc/route.ts
import { db } from "@/db";
import { kyc, users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const admin = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (!admin || admin.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const allKYC = await db.select()
      .from(kyc)
      .leftJoin(users, eq(kyc.userId, users.id))
      .orderBy(desc(kyc.createdAt));

    return NextResponse.json(allKYC);
  } catch (error) {
    console.error('Error fetching KYC records:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

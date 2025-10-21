// app/api/check-sync/route.ts
import { db } from "@/db";
import { users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ synced: false }, { status: 401 });
    }

    const user = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    return NextResponse.json({ synced: !!user });
  } catch (error) {
    return NextResponse.json({ synced: false }, { status: 500 });
  }
}

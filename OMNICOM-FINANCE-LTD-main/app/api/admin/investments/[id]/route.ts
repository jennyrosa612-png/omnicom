import { db } from "@/db";
import { investments, users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const admin = await db.query.users.findFirst({
      where: eq(users.id, userId),
      columns: { role: true }
    });

    if (!admin || admin.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;

    const result = await db.delete(investments)
      .where(eq(investments.id, id))
      .returning();

    if (result.length === 0) {
      return NextResponse.json({ error: 'Investment not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Investment deleted successfully' });

  } catch (error) {
    console.error('Delete investment error:', error);
    return NextResponse.json(
      { error: 'Failed to delete investment' }, 
      { status: 500 }
    );
  }
}

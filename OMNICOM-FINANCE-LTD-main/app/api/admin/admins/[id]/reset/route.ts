// app/api/admin/users/[id]/reset/route.ts
import { db } from "@/db";
import { users } from "@/db/schema";
import { RoleResetEmail } from "@/emails/RoleResetEmail";
import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { Resend } from 'resend';


const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const admin = await db.query.users.findFirst({
      where: eq(users.id, userId),
      columns: {
        id: true,
        role: true,
        email: true
      }
    });
    
    if (!admin || admin.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Get the user being reset
    const targetUser = await db.query.users.findFirst({
      where: eq(users.id, params.id),
    });

    if (!targetUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Update user role
    await db
      .update(users)
      .set({ 
        role: 'user',
        updatedAt: new Date(),
      })
      .where(eq(users.id, params.id));

    // Send email to user
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
      to: targetUser.email,
      subject: 'Account Role Update',
      react: RoleResetEmail({
        userFirstName: targetUser.firstName || targetUser.email,
        isAdminCopy: false
      })
    });

    // Send copy to company
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
    to:'ziecozeno4@gmail.com',
      subject: `Role Reset - ${targetUser.email}`,
      react: RoleResetEmail({
        userFirstName: targetUser.firstName || targetUser.email,
        isAdminCopy: true
      })
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error resetting role:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

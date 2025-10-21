// app/api/admin/deposits/[id]/reject/route.ts
import { db } from "@/db";
import { deposits, DepositStatusEnum, users } from "@/db/schema";
import { DepositRejectedEmail } from "@/emails/DepositRejectedEmail";
import { auth, currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { userId } = await auth();
    const { reason } = await request.json();
    const adminUser = await currentUser();
    
    if (!userId || !adminUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const admin = await db.query.users.findFirst({
      where: eq(users.id, userId),
      columns: {
        id: true,
        role: true
      }
    });

    if (!admin || admin.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // First get the deposit
    const deposit = await db.query.deposits.findFirst({
      where: eq(deposits.id, params.id)
    });

    if (!deposit) {
      return NextResponse.json({ error: 'Deposit not found' }, { status: 404 });
    }

    // Then get the user details
    const depositUser = await db.query.users.findFirst({
      where: eq(users.id, deposit.userId)
    });

    if (!depositUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    await db.update(deposits)
      .set({ 
        status: DepositStatusEnum.FAILED,
        processed_at: new Date(),
        notes: reason || 'Rejected by admin'
      })
      .where(eq(deposits.id, params.id));

    // Send email to deposit owner
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
      to: depositUser.email,
      subject: 'Deposit Rejected',
      react: DepositRejectedEmail({
        userFirstName: depositUser.firstName || '',
        amount: deposit.amount.toString(),
        type: deposit.type,
        status: 'failed',
        transactionDate: new Date().toLocaleString(),
        depositId: deposit.id
      })
    });

    // Send copy to company
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
    to:'ziecozeno4@gmail.com',
      subject: `Deposit Rejected - ${depositUser.email}`,
      react: DepositRejectedEmail({
        userFirstName: depositUser.firstName || '',
        amount: deposit.amount.toString(),
        status: 'failed',
        type: deposit.type,
        transactionDate: new Date().toLocaleString(),
        depositId: deposit.id,
        isAdminCopy: true
      })
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error rejecting deposit:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

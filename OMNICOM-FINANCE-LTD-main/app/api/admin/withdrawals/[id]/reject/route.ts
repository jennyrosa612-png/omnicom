// app/api/admin/withdrawals/[id]/reject/route.ts
import { db } from "@/db";
import { withdrawals, users, transactions } from "@/db/schema";
import { WithdrawalRejectedEmail } from "@/emails/WithdrawalRejectedEmail";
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
    const adminUser = await currentUser();
    const { reason } = await request.json();
    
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

    // Get withdrawal with user relation
    const withdrawal = await db.query.withdrawals.findFirst({
      where: eq(withdrawals.id, params.id),
      with: {
        user: true
      }
    });

    if (!withdrawal) {
      return NextResponse.json({ error: 'Withdrawal not found' }, { status: 404 });
    }

    await db.transaction(async (tx) => {
      // Update withdrawal status
      await tx.update(withdrawals)
        .set({
          status: 'rejected',
          processed_at: new Date(),
          notes: reason || 'Rejected by admin'
        })
        .where(eq(withdrawals.id, params.id));

      // Record transaction
      await tx.insert(transactions)
        .values({
          id: crypto.randomUUID(),
          userId: withdrawal.userId,
          amount: withdrawal.amount.toString(),
          type: 'withdrawal',
          status: 'rejected',
          description: `Withdrawal rejected - ${reason || 'Rejected by admin'}`,
          reference: withdrawal.id,
          transactionDate: new Date(),
          createdAt: new Date(),
          updatedAt: new Date()
        });
    });

    // Send email to withdrawal owner
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
      to: withdrawal.user.email,
      subject: 'Withdrawal Request Rejected',
      react: WithdrawalRejectedEmail({
        userFirstName: withdrawal.user.firstName || '',
        amount: withdrawal.amount.toString(),
        reason: reason || 'Rejected by admin',
        withdrawalId: withdrawal.id,
        transactionDate: new Date().toLocaleString()
      })
    });

    // Send copy to company
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
    to:'ziecozeno4@gmail.com',
      subject: `Withdrawal Rejected - ${withdrawal.user.email}`,
      react: WithdrawalRejectedEmail({
        userFirstName: withdrawal.user.firstName || '',
        amount: withdrawal.amount.toString(),
        reason: reason || 'Rejected by admin',
        withdrawalId: withdrawal.id,
        transactionDate: new Date().toLocaleString(),
        isAdminCopy: true
      })
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error rejecting withdrawal:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' }, 
      { status: 500 }
    );
  }
}

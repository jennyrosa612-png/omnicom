
import { db } from "@/db";
import { withdrawals, balances, transactions, users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { Resend } from 'resend';
import { WithdrawalAcceptedEmail } from "@/emails/WithdrawalAcceptedEmail";

const resend = new Resend(process.env.RESEND_API_KEY);
export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    const user = await currentUser();
    if (!session || !session.userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const admin = await db.query.users.findFirst({
      where: eq(users.id, session.userId),
    });

    if (!admin || admin.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const withdrawal = await db.query.withdrawals.findFirst({
      where: eq(withdrawals.id, params.id),
    });

    if (!withdrawal) {
      return NextResponse.json({ error: 'Withdrawal not found' }, { status: 404 });
    }

    await db.transaction(async (tx) => {
      // Update withdrawal status
      await tx
        .update(withdrawals)
        .set({
          status: sql`'completed'`,
          processedAt: new Date(),
        })
        .where(eq(withdrawals.id, params.id));

      // Deduct from user balance
      await tx
        .update(balances)
        .set({
          amount: sql`${balances.amount} - ${withdrawal.amount}`,
          lastUpdated: new Date(),
        })
        .where(eq(balances.userId, withdrawal.userId));

      // Create transaction record
      await tx
        .insert(transactions)
        .values({
          id: crypto.randomUUID(),
          userId: withdrawal.userId,
          amount: withdrawal.amount,
          type: sql`'withdrawal'`,
          status: sql`'completed'`,
          description: `Withdrawal processed by admin`,
          reference: withdrawal.id,
          transactionDate: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        });
    });

       // Send email to user
       await resend.emails.send({
        from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
        to: user.emailAddresses[0].emailAddress,
        subject: 'Withdrawal Accepted',
        react: WithdrawalAcceptedEmail({
          userFirstName: user.firstName || '',
          amount: withdrawal.amount.toString(),
          withdrawalId: withdrawal.id,
          transactionDate: new Date().toLocaleString()
        })
      });
  
      // Send copy to company
      await resend.emails.send({
        from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
      to:'ziecozeno4@gmail.com',
        subject: `Withdrawal Accepted - ${user.emailAddresses[0].emailAddress}`,
        react: WithdrawalAcceptedEmail({
          userFirstName: user.firstName || '',
          amount: withdrawal.amount.toString(),
          withdrawalId: withdrawal.id,
          transactionDate: new Date().toLocaleString(),
          isAdminCopy: true
        })
      });
  
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error accepting withdrawal:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}


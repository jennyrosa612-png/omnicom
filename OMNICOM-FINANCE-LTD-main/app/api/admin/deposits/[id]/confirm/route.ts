// app/api/admin/deposits/[id]/confirm/route.ts
import { db } from "@/db";
import { deposits, balances, transactions, users, DepositStatusEnum } from "@/db/schema";
import { DepositEmail } from "@/emails/deposit-email";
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

    // Get deposit with user relation
    const deposit = await db.query.deposits.findFirst({
      where: eq(deposits.id, params.id),
      with: {
        user: true
      }
    });

    if (!deposit) {
      return NextResponse.json({ error: 'Deposit not found' }, { status: 404 });
    }

    await db.transaction(async (tx) => {
      // Update deposit status
      await tx.update(deposits)
        .set({ 
          status: DepositStatusEnum.SUCCESSFUL,
          processedAt: new Date(),
        })
        .where(eq(deposits.id, params.id));

      // Update user balance
      const existingBalance = await tx.query.balances.findFirst({
        where: eq(balances.userId, deposit.userId)
      });

      if (existingBalance) {
        await tx.update(balances)
          .set({ 
            amount: `${Number(existingBalance.amount) + Number(deposit.amount)}`,
            lastUpdated: new Date()
          })
          .where(eq(balances.userId, deposit.userId));
      } else {
        await tx.insert(balances)
          .values({
            id: crypto.randomUUID(),
            userId: deposit.userId,
            amount: deposit.amount.toString(),
            lastUpdated: new Date()
          });
      }

      // Record transaction
      await tx.insert(transactions)
        .values({
          id: crypto.randomUUID(),
          userId: deposit.userId,
          amount: deposit.amount.toString(),
          type: 'deposit',
          status: 'completed',
          description: `Deposit confirmed - ${deposit.type}`,
          reference: deposit.id,
          transactionDate: new Date(),
          createdAt: new Date(),
          updatedAt: new Date()
        });
    });

    // Send email to deposit owner using deposit.user data
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
      to: deposit.user.email,
      subject: 'Deposit Confirmation',
      react: DepositEmail({
        userFirstName: deposit.user.firstName || '',
        amount: deposit.amount.toString(),
        type: deposit.type,
        status: DepositStatusEnum.SUCCESSFUL,
        transactionDate: new Date().toLocaleString(),
        depositId: deposit.id
      })
    });

    // Send copy to company
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
    to:'ziecozeno4@gmail.com',
      subject: `Deposit Confirmed - ${deposit.user.email}`,
      react: DepositEmail({
        userFirstName: deposit.user.firstName || '',
        amount: deposit.amount.toString(),
        type: deposit.type,
        status: DepositStatusEnum.SUCCESSFUL,
        transactionDate: new Date().toLocaleString(),
        depositId: deposit.id,
        isAdminCopy: true
      })
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error confirming deposit:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

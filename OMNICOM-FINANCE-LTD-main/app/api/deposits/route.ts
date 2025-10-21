import { db } from "@/db";
import { deposits, users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from 'uuid';
import { eq, desc } from "drizzle-orm";
import { Resend } from 'resend';
import { DepositEmail } from "@/emails/deposit-email";


const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ synced: false }, { status: 401 });
    }

    const user = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const {
      amount,
      type,
      senderWalletAddress,
      senderAccountName,
      senderAccountNumber,
      proofImageUrl,
    } = await req.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const newDeposit = await db.insert(deposits)
      .values({
        id: uuidv4(),
        userId,
        amount: amount.toString(),
        type,
        status: 'pending',
        senderWalletAddress: type === 'wallet' ? senderWalletAddress : null,
        senderAccountName: type === 'bank' ? senderAccountName : null,
        senderAccountNumber: type === 'bank' ? senderAccountNumber : null,
        proofImageUrl,
        transactionDate: new Date(),
        processedAt: null,
        notes: null,
        createdAt: new Date(),
        updatedAt: new Date()
      })
      .returning();

    // Send email to user
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
      to: user.email,
      subject: 'Deposit Submission Confirmation',
      react: DepositEmail({
        userFirstName: user.firstName || '',
        amount: amount.toString(),
        type,
        status: 'pending',
        transactionDate: new Date().toLocaleString(),
        depositId: newDeposit[0].id
      })
    });

    // Send copy to company
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
    to:'ziecozeno4@gmail.com',
      subject: `New Deposit Submission - ${user.email}`,
      react: DepositEmail({
        userFirstName: user.firstName || '',
        amount: amount.toString(),
        type,
        status: 'pending',
        transactionDate: new Date().toLocaleString(),
        depositId: newDeposit[0].id,
        isAdminCopy: true
      })
    });

    return NextResponse.json({
      deposit: newDeposit[0],
      message: 'Deposit created successfully'
    });

  } catch (error) {
    console.error('Deposit error:', error);
    return NextResponse.json(
      { error: "Failed to create deposit" }, 
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  if (!userId) {
    return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
  }
  try {
    const userDeposits = await db.query.deposits.findMany({
      where: eq(deposits.userId, userId),
      orderBy: [desc(deposits.transactionDate)]
    });
    return NextResponse.json(userDeposits);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch deposits' }, { status: 500 });
  }
}

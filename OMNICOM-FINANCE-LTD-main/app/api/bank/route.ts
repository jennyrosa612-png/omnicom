// app/api/bank/route.ts
import { db } from "@/db";
import { users, paymentMethods } from "@/db/schema";
import {  eq } from "drizzle-orm";
import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { Resend } from 'resend';
import { BankDetailsEmail } from "@/emails/bank-details-email";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { userId } = auth();
    const user = await currentUser();
    
    if (!userId || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { omnicomName, accountHolderName, bankName, accountNumber } = await req.json();

    // Basic validation
    if (!omnicomName || !accountHolderName || !bankName || !accountNumber) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Validate account number format
    if (!accountNumber.match(/^\d{8,12}$/)) {
      return NextResponse.json({ error: "Invalid account number format" }, { status: 400 });
    }

    // Check if user already has a default bank payment method
    const existingDefaultBank = await db.query.paymentMethods.findFirst({
      where: eq(paymentMethods.userId, userId),
      and: [
        eq(paymentMethods.type, 'bank'),
        eq(paymentMethods.isDefault, true)
      ]
    });

    await db.transaction(async (tx) => {
      // If there's an existing default, update it to non-default
      if (existingDefaultBank) {
        await tx.update(paymentMethods)
          .set({ isDefault: false })
          .where(eq(paymentMethods.id, existingDefaultBank.id));
      }

      // Create new payment method record
      await tx.insert(paymentMethods).values({
        id: crypto.randomUUID(),
        userId,
        type: 'bank',
        omnicomName,
        accountHolderName,
        bankName,
        accountNumber,
        isDefault: true,
        isVerified: false,
        createdAt: new Date(),
        updatedAt: new Date()
      });

      // Update user's bank details status
      await tx.update(users)
        .set({
          hasBankDetails: true,
          updatedAt: new Date(),
        })
        .where(eq(users.id, userId));
    });

    // Send confirmation email
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
      to: user.emailAddresses[0].emailAddress,
      subject: 'Bank Details Received',
      react: BankDetailsEmail({
        userFirstName: user.firstName || '',
        accountHolderName,
        bankName,
        accountNumber
      })
    });
    
    return NextResponse.json({ 
      success: true,
      message: "Bank details saved successfully"
    });
  } catch (error) {
    console.error('Error saving bank details:', error);
    return NextResponse.json(
      { error: "Internal Server Error" }, 
      { status: 500 }
    );
  }
}

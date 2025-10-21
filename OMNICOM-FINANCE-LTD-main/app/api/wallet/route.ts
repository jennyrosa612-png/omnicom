import { db } from "@/db";
import { users, paymentMethods } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { Resend } from 'resend';
import { WalletDetailsEmail } from "@/emails/wallet-details-email";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { userId } = auth();
    const user = await currentUser();
    if (!userId || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { omnicomName, walletProvider, walletAddress } = await req.json();
    if (!omnicomName || !walletProvider || !walletAddress) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }
    // Check if user already has a default Wallet payment method
    const existingDefaultWallet = await db.query.paymentMethods.findFirst({
      where: (pm, { eq, and }) => and(
        eq(pm.userId, userId),
        eq(pm.type, 'wallet'),
        eq(pm.isDefault, true)
      )
    });
    await db.transaction(async (tx) => {
      // If there's an existing default, update it to non-default
      if (existingDefaultWallet) {
        await tx.update(paymentMethods)
          .set({ isDefault: false })
          .where(eq(paymentMethods.id, existingDefaultWallet.id));
      }
      // Create new payment method record
      await tx.insert(paymentMethods).values({
        id: crypto.randomUUID(),
        userId,
        type: 'wallet',
        omnicomName,
        walletProvider,
        walletAddress,
        isDefault: true,
        isVerified: false,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      // Update user's Wallet details status
      await tx.update(users)
        .set({
          hasWalletDetails: true,
          walletProvider,
          walletAddress,
          omnicomName,
          updatedAt: new Date(),
        })
        .where(eq(users.id, userId));
    });
    // Send confirmation email
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
      to: user.emailAddresses[0].emailAddress,
      subject: 'Wallet Details Received',
      react: WalletDetailsEmail({
        userFirstName: user.firstName || '',
        walletProvider,
        walletAddress,
      })
    });
    return NextResponse.json({
      success: true,
      message: "Wallet details saved successfully"
    });
  } catch (error) {
    console.error('Error saving Wallet details:', error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    // Fetch user from DB
    const user = await db.query.users.findFirst({
      where: (u, { eq }) => eq(u.id, userId),
    });
    if (!user || !user.walletAddress) {
      return NextResponse.json({ error: 'Wallet address not set' }, { status: 404 });
    }
    return NextResponse.json({
      walletAddress: user.walletAddress,
      walletProvider: user.walletProvider,
      omnicomName: user.omnicomName,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

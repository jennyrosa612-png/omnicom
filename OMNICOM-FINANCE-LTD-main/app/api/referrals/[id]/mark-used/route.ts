import { db } from '@/db';
import { userReferrals, users, balances, transactions } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { ReferralRewardEmail } from '@/emails/ReferralRewardEmail';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    // Find referral by id
    const referral = await db.query.userReferrals.findFirst({ 
      where: eq(userReferrals.id, params.id),
      with: {
        referrer: {
          columns: {
            id: true,
            email: true,
            firstName: true,
            username: true
          }
        },
        referredUser: {
          columns: {
            id: true,
            email: true,
            firstName: true,
            username: true
          }
        }
      }
    });
    
    if (!referral) {
      return NextResponse.json({ error: 'Referral not found' }, { status: 404 });
    }

    // Check if already used
    if (referral.used) {
      return NextResponse.json({ error: 'Referral already used' }, { status: 400 });
    }

    const referrer = referral.referrer;
    const referredUser = referral.referredUser;
    const rewardAmount = 10; // $10 per referral

    // Mark as used
    await db.update(userReferrals).set({ 
      used: true, 
      updatedAt: new Date() 
    } as any).where(eq(userReferrals.id, params.id));

    // Update referrer's balance
    const referrerBalance = await db.query.balances.findFirst({
      where: eq(balances.userId, referrer.id)
    });

    if (referrerBalance) {
      const newReferrerBalance = parseFloat(referrerBalance.amount) + rewardAmount;
      await db.update(balances).set({
        amount: newReferrerBalance.toString(),
        lastUpdated: new Date()
      } as any).where(eq(balances.id, referrerBalance.id));
    } else {
      // Create balance record if it doesn't exist
      await db.insert(balances).values({
        id: `balance_${referrer.id}`,
        userId: referrer.id,
        amount: rewardAmount.toString(),
        lastUpdated: new Date()
      } as any);
    }

    // Update referred user's balance
    const referredUserBalance = await db.query.balances.findFirst({
      where: eq(balances.userId, referredUser.id)
    });

    if (referredUserBalance) {
      const newReferredUserBalance = parseFloat(referredUserBalance.amount) + rewardAmount;
      await db.update(balances).set({
        amount: newReferredUserBalance.toString(),
        lastUpdated: new Date()
      } as any).where(eq(balances.id, referredUserBalance.id));
    } else {
      // Create balance record if it doesn't exist
      await db.insert(balances).values({
        id: `balance_${referredUser.id}`,
        userId: referredUser.id,
        amount: rewardAmount.toString(),
        lastUpdated: new Date()
      } as any);
    }

    // Create transaction for referrer
    await db.insert(transactions).values({
      id: `tx_${referrer.id}_referral_${Date.now()}`,
      userId: referrer.id,
      description: `Referral reward for ${referredUser.firstName || referredUser.username || 'User'}`,
      amount: rewardAmount.toString(),
      type: 'referral_reward',
      status: 'completed',
      reference: `REF_${referral.id}`,
      transactionDate: new Date()
    } as any);

    // Create transaction for referred user
    await db.insert(transactions).values({
      id: `tx_${referredUser.id}_welcome_${Date.now()}`,
      userId: referredUser.id,
      description: `Welcome bonus for joining through referral`,
      amount: rewardAmount.toString(),
      type: 'welcome_bonus',
      status: 'completed',
      reference: `REF_${referral.id}`,
      transactionDate: new Date()
    } as any);

    // Send reward emails
    const emailResults = await Promise.all([
   
      resend.emails.send({
        from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
        to: referrer.email!,
        subject: `Referral Reward Earned - $${rewardAmount}!`,
        react: ReferralRewardEmail({
          userName: referrer.firstName || referrer.username || 'User',
          rewardAmount,
          referralType: 'referrer',
          referredUserName: referredUser.firstName || referredUser.username || 'User'
        })
      }),
      // Email to referred user
      resend.emails.send({
        from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
        to: referredUser.email!,
        subject: `Welcome Bonus - $${rewardAmount} Referral Reward!`,
        react: ReferralRewardEmail({
          userName: referredUser.firstName || referredUser.username || 'User',
          rewardAmount,
          referralType: 'referred',
          referrerName: referrer.firstName || referrer.username || 'User'
        })
      })
    ]);

    console.log('Referral reward emails sent:', emailResults);

    const updatedReferral = await db.query.userReferrals.findFirst({ 
      where: eq(userReferrals.id, params.id) 
    });
    
    return NextResponse.json({ 
      success: true, 
      referral: updatedReferral,
      rewardAmount,
      message: `Successfully processed referral reward of $${rewardAmount} for both users`
    });
  } catch (error) {
    console.error('Error marking referral as used:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
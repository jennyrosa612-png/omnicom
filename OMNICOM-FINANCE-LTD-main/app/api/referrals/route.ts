import { ReferralOwnerEmail } from "@/emails/ReferralOwnerEmail";
import { ReferredUserEmail } from "@/emails/ReferredUserEmail";
import { ReferralRewardEmail } from "@/emails/ReferralRewardEmail";
import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/db"; 
import { users, userReferrals, deposits, balances, transactions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest): Promise<NextResponse> {
  const { userId } = await auth();
  const user = await currentUser();
  if (!userId || !user) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }
  
  const { referralId } = await request.json();
  console.log('Referral POST request:', { userId, referralId, userEmail: user.emailAddresses[0].emailAddress });

  try {
    if (referralId === userId) {
      return NextResponse.json({ error: "Self referral not allowed" }, { status: 400 });
    }

    // First try to find referrer by ID (if referralId is a valid user ID)
    let referrer = await db.query.users.findFirst({
      where: eq(users.id, referralId),
    });

    // If not found by ID, try to find by username
    if (!referrer) {
      console.log('Referrer not found by ID, trying username:', referralId);
      referrer = await db.query.users.findFirst({
        where: eq(users.username, referralId),
      });
    }

    if (!referrer) {
      console.log('Referral failed: Invalid referrer ID/username:', referralId);
      return NextResponse.json({ error: "Invalid referral - user not found" }, { status: 404 });
    }

    console.log('Found referrer:', { id: referrer.id, username: referrer.username, email: referrer.email });

    const referredUser = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (!referredUser) {
      console.log('Referral failed: User not found:', userId);
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Check if user already has a referral
    const existingReferral = await db.query.userReferrals.findFirst({
      where: eq(userReferrals.referredUserId, userId),
    });

    if (existingReferral) {
      console.log('Referral failed: User already has referral:', { userId, existingReferralId: existingReferral.id });
      return NextResponse.json({ error: "Referral already exists" }, { status: 400 });
    }

    // Create referral record using the actual referrer ID
    console.log('Inserting referral:', {referrerId: referrer.id, referredUserId: userId});
    const newReferral = await db.insert(userReferrals).values({
      id: `${referrer.id}_${userId}_${Date.now()}`,
      referrerId: referrer.id,
      referredUserId: userId,
    }).returning();
    console.log('Referral inserted:', newReferral);

    // Give welcome bonus to referred user immediately
    const welcomeBonusAmount = 10; // $10 welcome bonus
    
    // Update referred user's balance
    const referredUserBalance = await db.query.balances.findFirst({
      where: eq(balances.userId, userId)
    });

    if (referredUserBalance) {
      const newBalance = parseFloat(referredUserBalance.amount) + welcomeBonusAmount;
      await db.update(balances).set({
        amount: newBalance.toString(),
        lastUpdated: new Date()
      } as any).where(eq(balances.id, referredUserBalance.id));
    } else {
      // Create balance record if it doesn't exist
      await db.insert(balances).values({
        id: `balance_${userId}`,
        userId: userId,
        amount: welcomeBonusAmount.toString(),
        lastUpdated: new Date()
      } as any);
    }

    // Create transaction for welcome bonus
    await db.insert(transactions).values({
      id: `tx_${userId}_welcome_${Date.now()}`,
      userId: userId,
      description: `Welcome bonus for joining through referral`,
      amount: welcomeBonusAmount.toString(),
      type: 'welcome_bonus',
      status: 'completed',
      reference: `REF_${newReferral[0].id}`,
      transactionDate: new Date()
    } as any);

    // Send emails
    const emailResults = await Promise.all([
      resend.emails.send({
        from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
        to: referrer.email!,
        subject: 'New Referral Registration!',
        react: ReferralOwnerEmail({
          ownerName: referrer.firstName || referrer.username || 'User',
          referredUserEmail: referredUser.email!,
          date: new Date().toISOString()
        })
      }),
      resend.emails.send({
        from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
        to: referredUser.email!,
        subject: 'Welcome to OMNICOM FINANCE LTD!',
        react: ReferredUserEmail({
          userName: referredUser.firstName || referredUser.username || 'User',
          referrerName: referrer.firstName || referrer.username || 'User',
          date: new Date().toISOString()
        })
      }),
      // Send welcome bonus email
      resend.emails.send({
        from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
        to: referredUser.email!,
        subject: `Welcome Bonus - $${welcomeBonusAmount} Referral Reward!`,
        react: ReferralRewardEmail({
          userName: referredUser.firstName || referredUser.username || 'User',
          rewardAmount: welcomeBonusAmount,
          referralType: 'referred',
          referrerName: referrer.firstName || referrer.username || 'User'
        })
      })
    ]);
    console.log('Email results:', emailResults);

    return NextResponse.json({
      ...newReferral[0], 
      welcomeBonus: welcomeBonusAmount,
      message: `Referral created successfully! Welcome bonus of $${welcomeBonusAmount} added to your account.`
    }, { status: 200 });

  } catch (error) {
    console.error("Referral API error:", error?.stack || error);
    return NextResponse.json({ 
      error: "Failed to process referral" 
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const referredUserId = searchParams.get('referredUserId');
  
  // Handle the new userId parameter for fetching user's referrals
  if (userId) {
    try {
      // Get referrals where the user is the referrer
      const referrals = await db.query.userReferrals.findMany({
        where: eq(userReferrals.referrerId, userId),
        with: {
          referredUser: {
            columns: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              username: true,
              profileImageUrl: true,
              createdAt: true
            }
          }
        }
      });

      // Get deposit information for each referred user
      const referralsWithDeposits = await Promise.all(
        referrals.map(async (ref) => {
          const userDeposits = await db.query.deposits.findMany({
            where: eq(deposits.userId, ref.referredUserId),
            columns: {
              id: true,
              amount: true,
              status: true,
              createdAt: true
            }
          });

          const hasDeposited = userDeposits.length > 0;
          const totalDeposited = userDeposits
            .filter(d => d.status === 'successful')
            .reduce((sum, d) => sum + parseFloat(d.amount), 0);

          return {
            id: ref.id,
            username: ref.referredUser?.username,
            firstName: ref.referredUser?.firstName,
            lastName: ref.referredUser?.lastName,
            email: ref.referredUser?.email,
            profileImageUrl: ref.referredUser?.profileImageUrl,
            createdAt: ref.referredUser?.createdAt,
            used: ref.used,
            hasDeposited,
            totalDeposited,
            depositCount: userDeposits.length
          };
        })
      );

      const referralCount = referrals.length;
      const usedReferrals = referralsWithDeposits.filter(ref => ref.used).length;
      const referralBalance = usedReferrals * 10; // $10 per used referral

      return NextResponse.json({
        referralCount,
        referralBalance,
        usedReferrals,
        referrals: referralsWithDeposits
      });
    } catch (error) {
      console.error('Error fetching referral data:', error);
      return NextResponse.json({ error: 'Failed to fetch referral data' }, { status: 500 });
    }
  }
  
  // Handle the existing referredUserId parameter
  if (referredUserId) {
    try {
      const referral = await db.query.userReferrals.findFirst({
        where: eq(userReferrals.referredUserId, referredUserId),
      });
      if (!referral) {
        return NextResponse.json({ 
          error: 'Referral not found',
          message: 'No referral found for this user ID',
          referredUserId 
        }, { status: 404 });
      }
      return NextResponse.json(referral);
    } catch (error) {
      console.error('Error fetching referral by referredUserId:', error);
      return NextResponse.json({ 
        error: 'Failed to fetch referral',
        message: 'Database error occurred while fetching referral'
      }, { status: 500 });
    }
  }
  
  return NextResponse.json({ error: 'Missing userId or referredUserId parameter' }, { status: 400 });
}
  
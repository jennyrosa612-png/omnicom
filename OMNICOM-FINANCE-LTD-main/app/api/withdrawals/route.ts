// // app/api/withdrawals/route.ts
// import { db } from "@/db";
// import { withdrawals, balances, users, paymentMethods } from "@/db/schema";
// import { auth } from "@clerk/nextjs/server";
// import { NextResponse } from "next/server";
// import { v4 as uuidv4 } from 'uuid';
// import { eq, and } from "drizzle-orm";

// export async function POST(req: Request) {
//   try {
//     const { userId } = await auth();
    
//     if (!userId) {
//       return NextResponse.json({ synced: false }, { status: 401 });
//     }

//     const user = await db.select()
//       .from(users)
//       .where(eq(users.id, userId))
//       .limit(1);

//     if (!user[0]) {
//       return NextResponse.json({ error: "User not found" }, { status: 404 });
//     }

//     const { amount, type } = await req.json();

//     // Validate amount
//     if (!amount || amount < 100) {
//       return NextResponse.json({ error: "Minimum withdrawal amount is $100" }, { status: 400 });
//     }

//     // Check balance
//     const userBalance = await db.select()
//       .from(balances)
//       .where(eq(balances.userId, userId))
//       .limit(1);

//     if (!userBalance[0] || parseFloat(userBalance[0].amount.toString()) < amount) {
//       return NextResponse.json({ error: "Insufficient balance" }, { status: 400 });
//     }

//     // Get default payment method
//     const defaultPaymentMethod = await db.select()
//       .from(paymentMethods)
//       .where(
//         and(
//           eq(paymentMethods.userId, userId),
//           eq(paymentMethods.type, type),
//           eq(paymentMethods.isDefault, true)
//         )
//       )
//       .limit(1);

//     if (!defaultPaymentMethod[0]) {
//       return NextResponse.json({ error: `No default ${type} payment method found` }, { status: 400 });
//     }

//     // Create withdrawal record
//     const withdrawal = await db.insert(withdrawals)
//       .values({
//         id: uuidv4(),
//         userId,
//         amount: amount.toString(),
//         type,
//         status: 'pending',
//         paymentMethodId: defaultPaymentMethod[0].id,
//         createdAt: new Date(),
//         updatedAt: new Date()
//       })
//       .returning();

//     return NextResponse.json({
//       withdrawal: withdrawal[0],
//       message: 'Withdrawal request submitted successfully'
//     });

//   } catch (error) {
//     console.error('Withdrawal error:', error);
//     return NextResponse.json(
//       { error: "Failed to process withdrawal" }, 
//       { status: 500 }
//     );
//   }
// }

// export async function GET(req: Request) {
//   try {
//     const { userId } = await auth();
    
//     if (!userId) {
//       return NextResponse.json({ synced: false }, { status: 401 });
//     }

//     const userWithdrawals = await db.select()
//       .from(withdrawals)
//       .where(eq(withdrawals.userId, userId))
//       .orderBy(withdrawals.createdAt);

//     return NextResponse.json({ 
//       withdrawals: userWithdrawals,
//       count: userWithdrawals.length 
//     });

//   } catch (error) {
//     console.error('Get withdrawals error:', error);
//     return NextResponse.json(
//       { error: "Failed to fetch withdrawals" }, 
//       { status: 500 }
//     );
//   }
// }


// app/api/withdrawals/route.ts
import { db } from "@/db";
import { withdrawals, balances, users, paymentMethods } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from 'uuid';
import { eq, and } from "drizzle-orm";
import { Resend } from 'resend';
import { WithdrawalEmail } from "@/emails/withdrawal-email";


interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await db.query.users.findFirst({
      where: eq(users.id, userId),
      columns: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
      }
    }) as User | null;

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const { amount, type } = await req.json();

    if (!amount || amount < 100) {
      return NextResponse.json({ error: "Minimum withdrawal amount is $100" }, { status: 400 });
    }

    const userBalance = await db.select()
      .from(balances)
      .where(eq(balances.userId, userId))
      .limit(1);

    if (!userBalance[0] || parseFloat(userBalance[0].amount.toString()) < amount) {
      return NextResponse.json({ error: "Insufficient balance" }, { status: 400 });
    }

    const defaultPaymentMethod = await db.select()
      .from(paymentMethods)
      .where(
        and(
          eq(paymentMethods.userId, userId),
          eq(paymentMethods.type, type),
          eq(paymentMethods.isDefault, true)
        )
      )
      .limit(1);

    if (!defaultPaymentMethod[0]) {
      return NextResponse.json({ error: `No default ${type} payment method found` }, { status: 400 });
    }

    const withdrawal = await db.insert(withdrawals)
      .values({
        id: uuidv4(),
        userId,
        amount: amount.toString(),
        type,
        status: 'pending',
        paymentMethodId: defaultPaymentMethod[0].id,
        createdAt: new Date(),
        updatedAt: new Date()
      })
      .returning();

    // Send email to user
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
      to: user.email,
      subject: 'Withdrawal Request Confirmation',
      react: WithdrawalEmail({
        userFirstName: user.firstName || '',
        amount: amount.toString(),
        type,
        status: 'pending',
        transactionDate: new Date().toLocaleString(),
        withdrawalId: withdrawal[0].id,
        paymentMethod: defaultPaymentMethod[0]
      })
    });

    // Send copy to company
    await resend.emails.send({
      from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
    to:'ziecozeno4@gmail.com',
      subject: `New Withdrawal Request - ${user.email}`,
      react: WithdrawalEmail({
        userFirstName: user.firstName || '',
        amount: amount.toString(),
        type,
        status: 'pending',
        transactionDate: new Date().toLocaleString(),
        withdrawalId: withdrawal[0].id,
        paymentMethod: defaultPaymentMethod[0],
        isAdminCopy: true
      })
    });

    return NextResponse.json({
      withdrawal: withdrawal[0],
      message: 'Withdrawal request submitted successfully'
    });

  } catch (error) {
    console.error('Withdrawal error:', error);
    return NextResponse.json(
      { error: "Failed to process withdrawal" }, 
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ synced: false }, { status: 401 });
    }

    const userWithdrawals = await db.select()
      .from(withdrawals)
      .where(eq(withdrawals.userId, userId))
      .orderBy(withdrawals.createdAt);

    return NextResponse.json({ 
      withdrawals: userWithdrawals,
      count: userWithdrawals.length 
    });

  } catch (error) {
    console.error('Get withdrawals error:', error);
    return NextResponse.json(
      { error: "Failed to fetch withdrawals" }, 
      { status: 500 }
    );
  }
}
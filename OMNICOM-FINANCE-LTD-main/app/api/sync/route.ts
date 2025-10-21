// app/api/sync/route.ts
import { db } from "@/db";
import { users } from "@/db/schema";
import { auth, currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { WelcomeEmail } from "@/emails/WelcomeEmail";
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    const user = await currentUser();
    const { searchParams } = new URL(request.url);
    const ref = searchParams.get("ref");

    if (!userId || !user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Check if user already exists
    const existingUser = await db.query.users.findFirst({
      where: eq(users.id, userId),
    });

    if (existingUser) {
      return NextResponse.json({
        success: true,
        message: "User already synced",
      });
    }

    // Create new user
    await db.insert(users).values({
      id: userId,
      email: user.emailAddresses[0].emailAddress,
      firstName: user.firstName,
      lastName: user.lastName,
      username: user.username,
      profileImageUrl: user.imageUrl,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    if (ref) {
      try {
        await resend.emails.send({
          from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
          to: user.emailAddresses[0].emailAddress,
          subject: 'Welcome to OMNICOM FINANCE LTD!',
          react: WelcomeEmail({
            userFirstName: user.firstName || user.username || 'User',
            userEmail: user.emailAddresses[0].emailAddress
          })
        });
      } catch (emailError) {
        console.error("Failed to send welcome email:", emailError);
      }
    }

    return NextResponse.json({
      success: true,
      message: "User successfully synced",
    });
    
  } catch (error) {
    console.error("Sync error:", error);
    return NextResponse.json(
      { 
        success: false, 
        message: "Failed to sync user" 
      },
      { status: 500 }
    );
  }
}

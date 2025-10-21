// // app/api/admin/kyc/[id]/confirm/route.ts
// import { db } from "@/db";
// import { kyc, users } from "@/db/schema";
// import { KYCApprovedEmail } from "@/emails/KYCApprovedEmail";
// import { auth } from "@clerk/nextjs/server";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";
// import { Resend } from 'resend';

// const resend = new Resend(process.env.RESEND_API_KEY);

// export async function POST(
//   request: Request,
//   { params }: { params: { id: string } }
// ) {
//   console.log('Confirm API called with ID:', params.id);
//   try {
//     // Authentication and admin check (unchanged)
//     const { userId } = await auth();
//     if (!userId) {
//       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
//     }
//     const admin = await db.query.users.findFirst({
//       where: eq(users.id, userId),
//     });
//     if (!admin || admin.role !== 'admin') {
//       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
//     }

//     // Fetch the KYC record
//     const kycRecord = await db.query.kyc.findFirst({
//       where: eq(kyc.id, params.id),
//       with: {
//         users: true
//       }
//     });

//     if (!kycRecord) {
//       return NextResponse.json({ error: 'KYC record not found' }, { status: 404 });
//     }

//     // Update all KYC records for this user to 'approved'
//     await db.update(kyc)
//       .set({ 
//         status: 'approved',
//         updatedAt: new Date(),
//       })
//       .where(eq(kyc.userId, kycRecord.userId));

//     // Send confirmation email
//     await resend.emails.send({
//       from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
//       to: kycRecord.users.email,
//       subject: 'KYC Approved',
//       react: KYCApprovedEmail({
//         userFirstName: kycRecord.firstName,
//         kycId: kycRecord.id
//       })
//     });

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error('Error confirming KYC:', error);
//     return NextResponse.json(
//       { error: 'Internal Server Error', details: (error as Error).message },
//       { status: 500 }
//     );
//   }
// }


// app/api/admin/kyc/[id]/confirm/route.ts
import { db } from "@/db";
import { kyc } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  console.log('Confirm API called with ID:', params.id);
  try {
    // Fetch the KYC record
    const kycRecord = await db.query.kyc.findFirst({
      where: eq(kyc.id, params.id)
    });

    if (!kycRecord) {
      return NextResponse.json({ error: 'KYC record not found' }, { status: 404 });
    }

    // Update the KYC record to 'approved'
    await db.update(kyc)
      .set({ 
        status: 'approved',
        updatedAt: new Date(),
      })
      .where(eq(kyc.id, params.id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error confirming KYC:', error);
    return NextResponse.json(
      { error: 'Internal Server Error', details: (error as Error).message },
      { status: 500 }
    );
  }
}

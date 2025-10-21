// // app/api/admin/kyc/[id]/reject/route.ts
// import { db } from "@/db";
// import { kyc, users } from "@/db/schema";
// import { KYCRejectedEmail } from "@/emails/KYCRejectedEmail";
// import { auth, currentUser } from "@clerk/nextjs/server";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";
// import { Resend } from 'resend';
// import { v4 as uuidv4 } from 'uuid';

// const resend = new Resend(process.env.RESEND_API_KEY);

// export async function POST(
//   request: Request,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const { userId } = await auth();
//     const { reason } = await request.json();
//     const adminUser = await currentUser();
    
//     if (!userId || !adminUser) {
//       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
//     }

//     const admin = await db.query.users.findFirst({
//       where: eq(users.id, userId),
//       columns: {
//         id: true,
//         role: true
//       }
//     });

//     if (!admin || admin.role !== 'admin') {
//       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
//     }

//     const kycRecord = await db.query.kyc.findFirst({
//       where: eq(kyc.id, params.id),
//       with: { users: true }
//     });

//     if (!kycRecord) {
//       return NextResponse.json({ error: 'KYC record not found' }, { status: 404 });
//     }

//     await db.update(kyc)
//       .set({ 
//         status: 'rejected',
//         notes: reason || 'Rejected by admin',
//         updatedAt: new Date(),
//       })
//       .where(eq(kyc.id, params.id));

//     // Send email to user
//     await resend.emails.send({
//       from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
//       to: kycRecord.users.email,
//       subject: 'KYC Verification Update',
//       react: KYCRejectedEmail({
//         userFirstName: kycRecord.firstName,
//         reason: reason || 'Rejected by admin',
//         kycId: kycRecord.id
//       })
//     });

//     // Send copy to admin
//     await resend.emails.send({
//       from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
//     to:'ziecozeno4@gmail.com',
//       subject: `KYC Rejected - ${kycRecord.users.email}`,
//       react: KYCRejectedEmail({
//         userFirstName: kycRecord.firstName,
//         reason: reason || 'Rejected by admin',
//         kycId: kycRecord.id,
//         isAdminCopy: true
//       })
//     });

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error('Error rejecting KYC:', error);
//     return NextResponse.json(
//       { error: 'Internal Server Error' },
//       { status: 500 }
//     );
//   }
// }


// app/api/admin/kyc/[id]/reject/route.ts
import { db } from "@/db";
import { kyc } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  console.log('Reject API called with ID:', params.id);
  try {
    const { reason } = await request.json();

    console.log('Fetching KYC record...');
    const kycRecord = await db.query.kyc.findFirst({
      where: eq(kyc.id, params.id)
    });

    if (!kycRecord) {
      console.log('KYC record not found');
      return NextResponse.json({ error: 'KYC record not found' }, { status: 404 });
    }
    console.log('KYC record found:', kycRecord.id);

    console.log('Updating KYC status...');
    await db.update(kyc)
      .set({ 
        status: 'rejected',
        notes: reason || 'Rejected by admin',
        updatedAt: new Date(),
      })
      .where(eq(kyc.id, params.id));
    console.log('KYC status updated to rejected');

    console.log('API execution completed successfully');
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error rejecting KYC:', error);
    return NextResponse.json(
      { error: 'Internal Server Error', details: (error as Error).message },
      { status: 500 }
    );
  }
}

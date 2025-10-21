import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }
    return NextResponse.json({
      id: user.id,
      email: user.emailAddresses?.[0]?.emailAddress || null,
      name: user.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : null,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch user profile' }, { status: 500 });
  }
} 
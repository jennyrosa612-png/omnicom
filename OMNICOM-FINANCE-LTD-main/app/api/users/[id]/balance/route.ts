import { db } from '@/db';
import { users, balances } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const { amount, reason } = await request.json();
    if (!amount || isNaN(amount)) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }
    // Find user
    const user = await db.query.users.findFirst({ where: eq(users.id, params.id) });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    // Find or create balance
    let balance = await db.query.balances.findFirst({ where: eq(balances.userId, params.id) });
    if (balance) {
      const newAmount = Number(balance.amount) + Number(amount);
      await db.update(balances).set({ amount: newAmount.toString(), lastUpdated: new Date() }).where(eq(balances.userId, params.id));
      balance = { ...balance, amount: newAmount.toString() };
    } else {
      await db.insert(balances).values({
        id: crypto.randomUUID(),
        userId: params.id,
        amount: amount.toString(),
        lastUpdated: new Date(),
      });
      balance = await db.query.balances.findFirst({ where: eq(balances.userId, params.id) });
    }
    // Optionally, log the reason somewhere (not implemented here)
    return NextResponse.json({ success: true, balance });
  } catch (error) {
    console.error('Error updating balance:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
} 
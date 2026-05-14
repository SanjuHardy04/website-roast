import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { supabaseAdmin } from '@/lib/supabase';
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const signature = req.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json({ error: 'Missing stripe signature' }, { status: 400 });
    }

    let event;
    try {
      event = getStripe().webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET || ''
      );
    } catch (err: any) {
      return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any;
      
      const analysis_token = uuidv4();
      const token_expires_at = new Date();
      token_expires_at.setDate(token_expires_at.getDate() + 7);

      // Save Stripe payment to DB
      await supabaseAdmin.from('payments').insert({
        stripe_session_id: session.id,
        amount_usd: session.amount_total / 100,
        currency: 'USD',
        status: 'verified',
        analysis_token,
        token_expires_at: token_expires_at.toISOString(),
        ip_address: 'stripe-webhook'
      });
      
      // Usually webhook completes, and client polls or gets redirected with session_id to verify.
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

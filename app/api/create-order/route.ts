import { NextRequest, NextResponse } from 'next/server';
import { getRazorpay } from '@/lib/razorpay';
import { v4 as uuidv4 } from 'uuid';
import { generateHash } from '@/lib/utils';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount, currency = 'INR', page_input_hash, is_upi } = body;

    if (!amount || !page_input_hash) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    // UPI — manual payment, generate token directly
    if (is_upi) {
      const analysisToken = uuidv4();
      const { error: insertError } = await supabaseAdmin.from('payments').insert({
        amount_inr: currency === 'INR' ? amount : null,
        amount_usd: currency === 'USD' ? amount / 100 : null,
        currency,
        status: 'verified',
        analysis_token: analysisToken,
        token_expires_at: new Date(Date.now() + 365 * 86400000).toISOString(),
      });

      if (insertError) {
        return NextResponse.json({ error: 'Failed to create payment record' }, { status: 500 });
      }

      return NextResponse.json({
        analysis_token: analysisToken,
        amount,
        currency,
      });
    }

    // Razorpay — standard flow
    const options = {
      amount: amount,
      currency: currency,
      receipt: `receipt_${uuidv4().replace(/-/g, '').substring(0, 16)}`,
    };

    const order = await getRazorpay().orders.create(options);

    if (!order || !order.id) {
      throw new Error('Failed to create Razorpay order');
    }

    return NextResponse.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: any) {
    console.error('Create Order Error:', error);
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

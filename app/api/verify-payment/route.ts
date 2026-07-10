import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabaseAdmin } from '@/lib/supabase';
import { v4 as uuidv4 } from 'uuid';
import { getClientIp } from '@/lib/server-utils';
import { tellAethos } from '@/lib/aethos-connect';

export async function POST(req: NextRequest) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, page_input_hash, amount, currency } = await req.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET || '';
    if (!secret) {
      throw new Error('Missing Razorpay secret');
    }

    // Verify signature
    const generated_signature = crypto
      .createHmac('sha256', secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generated_signature !== razorpay_signature) {
      return NextResponse.json({ error: 'Payment signature validation failed' }, { status: 400 });
    }

    // Create Token
    const analysis_token = uuidv4();
    const token_expires_at = new Date();
    token_expires_at.setDate(token_expires_at.getDate() + 7); // 7 days

    // Insert into DB
    const { data: paymentRecord, error: dbError } = await supabaseAdmin
      .from('payments')
      .insert([
        {
          razorpay_order_id,
          razorpay_payment_id,
          amount_inr: currency === 'INR' ? amount : null,
          amount_usd: currency === 'USD' ? amount / 100 : null,
          currency,
          status: 'verified',
          analysis_token,
          token_expires_at: token_expires_at.toISOString(),
          ip_address: getClientIp(req),
        }
      ])
      .select('id')
      .single();

    if (dbError) {
      console.error('Supabase Error:', dbError);
      // We still return true because payment succeeded, but log error
      // In production, fallback to a queue or retry logic
    }

    // Fire-and-forget: send payment event to AethOS
    if (paymentRecord?.id) {
      tellAethos('payment.succeeded', {
        amount: currency === 'INR' ? amount : Math.round(amount / 100),
        currency,
        payment_id: paymentRecord.id,
        email: undefined, // email not available in this endpoint
      }).catch(() => {});
    }

    return NextResponse.json({ 
      success: true, 
      analysis_token,
      payment_id: paymentRecord?.id 
    });
  } catch (error: any) {
    console.error('Verify Payment Error:', error);
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

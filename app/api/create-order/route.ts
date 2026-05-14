import { NextRequest, NextResponse } from 'next/server';
import { getRazorpay } from '@/lib/razorpay';
import { v4 as uuidv4 } from 'uuid';
import { generateHash } from '@/lib/utils';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount, currency = 'INR', page_input_hash } = body;

    if (!amount || !page_input_hash) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    // Create order with Razorpay
    const options = {
      amount: amount, // amount in smallest currency unit (paise)
      currency: currency,
      receipt: `receipt_${uuidv4().replace(/-/g, '').substring(0, 16)}`,
    };

    const order = await getRazorpay().orders.create(options);

    if (!order || !order.id) {
      throw new Error('Failed to create Razorpay order');
    }

    // Since we don't know status yet, we could insert a pending payment here, 
    // but typically we wait for verify-payment to create it.
    // However, saving it as pending is safer for audit trails.
    // Let's rely on verify-payment for DB creation to reduce latency, 
    // or log it here.
    
    return NextResponse.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency
    });
  } catch (error: any) {
    console.error('Create Order Error:', error);
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

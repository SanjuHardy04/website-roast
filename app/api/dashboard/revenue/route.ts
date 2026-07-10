import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { checkDashboardRateLimit } from '@/lib/redis';
import { getClientIp } from '@/lib/server-utils';

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '').trim();
    if (token !== (process.env.DASHBOARD_TOKEN || '').trim()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const ip = getClientIp(req);
    if (!(await checkDashboardRateLimit(ip))) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const { data: payments } = await supabaseAdmin
      .from('payments')
      .select('amount_inr, amount_usd, currency, status, created_at, razorpay_order_id, stripe_session_id')
      .eq('status', 'verified')
      .order('created_at', { ascending: false });

    if (!payments) {
      return NextResponse.json({ daily: [], by_provider: [], monthly: 0, failed_payments: { count: 0, total_amount: 0 } });
    }

    const dailyMap = new Map<string, { total: number; inr: number; usd: number; count: number }>();
    const providerMap = new Map<string, { total: number; count: number }>();
    let monthlyTotal = 0;
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    for (const p of payments) {
      const date = new Date(p.created_at).toISOString().split('T')[0];
      const amountUsd = Number(p.amount_usd || 0);
      const amountInr = p.amount_inr || 0;
      const combined = amountInr / 83 + amountUsd;

      if (!dailyMap.has(date)) dailyMap.set(date, { total: 0, inr: 0, usd: 0, count: 0 });
      const d = dailyMap.get(date)!;
      d.total += combined;
      d.inr += amountInr;
      d.usd += amountUsd;
      d.count += 1;

      const provider = p.razorpay_order_id ? 'razorpay' : 'stripe';
      if (!providerMap.has(provider)) providerMap.set(provider, { total: 0, count: 0 });
      const pr = providerMap.get(provider)!;
      pr.total += combined;
      pr.count += 1;

      if (new Date(p.created_at) >= monthStart) {
        monthlyTotal += combined;
      }
    }

    const daily = Array.from(dailyMap.entries())
      .map(([date, vals]) => ({ date, ...vals }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const by_provider = Array.from(providerMap.entries()).map(([provider, vals]) => ({ provider, ...vals }));

    const { data: failedData } = await supabaseAdmin
      .from('payments')
      .select('amount_inr, amount_usd')
      .eq('status', 'failed');

    const failedCount = failedData?.length || 0;
    const failedTotal = (failedData || []).reduce((sum, f) => sum + (f.amount_inr || 0) / 83 + Number(f.amount_usd || 0), 0);

    return NextResponse.json({
      daily,
      by_provider,
      monthly: Math.round(monthlyTotal * 100) / 100,
      failed_payments: { count: failedCount, total_amount: Math.round(failedTotal * 100) / 100 },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

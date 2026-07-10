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

    const [revenueInr, revenueUsd, totalRoasts, payingIps, rateLimits, avgScore, emailStats] = await Promise.all([
      supabaseAdmin.from('payments').select('amount_inr').eq('status', 'verified'),
      supabaseAdmin.from('payments').select('amount_usd').eq('status', 'verified'),
      supabaseAdmin.from('reports').select('id', { count: 'exact', head: true }).eq('is_sample', false),
      supabaseAdmin.from('payments').select('ip_address').eq('status', 'verified'),
      supabaseAdmin.from('rate_limits').select('ip_address, roast_count'),
      supabaseAdmin.from('reports').select('overall_score').eq('is_sample', false),
      supabaseAdmin.from('email_deliveries').select('status'),
    ]);

    const totalRevenueInr = (revenueInr.data || []).reduce((sum, r) => sum + (r.amount_inr || 0), 0);
    const totalRevenueUsd = (revenueUsd.data || []).reduce((sum, r) => sum + Number(r.amount_usd || 0), 0);
    const payingIpsSet = new Set((payingIps.data || []).map(r => r.ip_address));
    const freeIpsSet = new Set((rateLimits.data || []).map(r => r.ip_address));
    const avg = (avgScore.data || []).reduce((sum, r) => sum + Number(r.overall_score || 0), 0);
    const avgScoreVal = (avgScore.data || []).length ? (avg / (avgScore.data || []).length) : 0;

    const emailDelivered = (emailStats.data || []).filter(r => r.status === 'delivered').length;
    const emailTotal = (emailStats.data || []).length;

    const allIps = new Set<string>();
    payingIpsSet.forEach(ip => allIps.add(ip));
    freeIpsSet.forEach(ip => allIps.add(ip));

    return NextResponse.json({
      total_revenue_inr: totalRevenueInr,
      total_revenue_usd: totalRevenueUsd,
      total_revenue_combined: Math.round((totalRevenueInr / 83 + totalRevenueUsd) * 100) / 100,
      total_roasts: totalRoasts.count || 0,
      paying_users: payingIpsSet.size,
      free_users: freeIpsSet.size,
      avg_score: Math.round(avgScoreVal * 10) / 10,
      total_unique_ips: allIps.size,
      repeat_users: (rateLimits.data || []).filter(r => (r.roast_count || 0) > 1).length,
      email_delivered: emailDelivered,
      email_total: emailTotal,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

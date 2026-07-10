import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { checkDashboardRateLimit } from '@/lib/redis';
import { getClientIp, maskIp } from '@/lib/server-utils';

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

    const [rateLimitData, paymentData, reportData, emailData] = await Promise.all([
      supabaseAdmin.from('rate_limits').select('ip_address, roast_count, last_roast_at'),
      supabaseAdmin.from('payments').select('ip_address, amount_inr, amount_usd, created_at').eq('status', 'verified'),
      supabaseAdmin.from('reports').select('payment_id, created_at').eq('is_sample', false),
      supabaseAdmin.from('email_deliveries').select('status'),
    ]);

    const rateLimits = rateLimitData.data || [];
    const payments = paymentData.data || [];
    const reports = reportData.data || [];
    const emails = emailData.data || [];

    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const allIps = new Set(rateLimits.map(r => r.ip_address));
    const payingIps = new Set(payments.map(p => p.ip_address));

    const ipRoastMap = new Map<string, number>();
    for (const rl of rateLimits) {
      ipRoastMap.set(rl.ip_address, rl.roast_count || 1);
    }

    const ipSpendMap = new Map<string, number>();
    for (const p of payments) {
      const existing = ipSpendMap.get(p.ip_address) || 0;
      const amount = (p.amount_inr || 0) / 83 + Number(p.amount_usd || 0);
      ipSpendMap.set(p.ip_address, existing + amount);
    }

    const todayIps = new Set(
      rateLimits.filter(r => new Date(r.last_roast_at).toISOString().split('T')[0] === today).map(r => r.ip_address)
    );
    const monthIps = new Set(
      rateLimits.filter(r => new Date(r.last_roast_at) >= monthStart).map(r => r.ip_address)
    );

    const topUsers = Array.from(ipRoastMap.entries())
      .map(([rawIp, count]) => ({ ip: maskIp(rawIp), roast_count: count, total_spent: Math.round((ipSpendMap.get(rawIp) || 0) * 100) / 100 }))
      .sort((a, b) => b.roast_count - a.roast_count)
      .slice(0, 20);

    const repeatUsers = Array.from(ipRoastMap.entries()).filter(([, count]) => count > 1).length;

    const paidReports = reports.filter(r => r.payment_id).length;
    const emailedReports = emails.filter(e => e.status === 'delivered').length;

    return NextResponse.json({
      total_unique_ips: allIps.size,
      this_month_ips: monthIps.size,
      today_ips: todayIps.size,
      paying_users: payingIps.size,
      repeat_users: repeatUsers,
      top_users: topUsers,
      funnel: {
        roasts_completed: reports.length,
        payments_made: payingIps.size,
        reports_with_payment: paidReports,
        emails_delivered: emailedReports,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

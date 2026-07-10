import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { checkDashboardRateLimit } from '@/lib/redis';
import { getClientIp } from '@/lib/server-utils';

function maskEmail(email: string): string {
  const at = email.indexOf('@');
  if (at <= 1) return email;
  return email[0] + '***' + email.slice(at);
}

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

    const [reports, payments, emails] = await Promise.all([
      supabaseAdmin.from('reports').select('id, overall_score, page_url, created_at, is_sample').order('created_at', { ascending: false }).limit(20),
      supabaseAdmin.from('payments').select('id, amount_inr, amount_usd, currency, status, created_at').order('created_at', { ascending: false }).limit(20),
      supabaseAdmin.from('email_deliveries').select('id, email, status, created_at').order('created_at', { ascending: false }).limit(20),
    ]);

    const activities: Array<{ type: string; time: string; detail: string; id: string }> = [];

    for (const r of reports.data || []) {
      activities.push({
        type: r.is_sample ? 'sample_roast' : 'roast_completed',
        time: r.created_at,
        detail: `${r.page_url || 'text input'} — score ${r.overall_score || 'N/A'}`,
        id: r.id,
      });
    }

    for (const p of payments.data || []) {
      const amount = p.amount_inr ? `₹${(p.amount_inr / 100).toFixed(0)}` : `$${p.amount_usd}`;
      const provider = p.currency === 'INR' ? 'Razorpay' : 'Stripe';
      activities.push({
        type: p.status === 'verified' ? 'payment_received' : 'payment_failed',
        time: p.created_at,
        detail: `${amount} — ${provider} (${p.status})`,
        id: p.id,
      });
    }

    for (const e of emails.data || []) {
      activities.push({
        type: e.status === 'delivered' ? 'email_delivered' : 'email_failed',
        time: e.created_at,
        detail: `${maskEmail(e.email)} — ${e.status}`,
        id: e.id,
      });
    }

    activities.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

    return NextResponse.json({ activities: activities.slice(0, 50) });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

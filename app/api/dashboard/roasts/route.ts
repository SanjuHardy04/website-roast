import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { checkDashboardRateLimit } from '@/lib/redis';
import { getClientIp } from '@/lib/server-utils';

const DIMENSION_NAMES = [
  'Headline Clarity', 'Value Proposition', 'CTA Strength', 'Trust Signals',
  'Social Proof', 'Objections Handled', 'Readability', 'Urgency/FOMO',
  'Next-Step Friction', 'Mobile & Speed',
];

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

    const { data: reports } = await supabaseAdmin
      .from('reports')
      .select('id, payment_id, overall_score, dimensions, is_sample, created_at')
      .eq('is_sample', false)
      .order('created_at', { ascending: false });

    if (!reports) {
      return NextResponse.json({ daily: [], today: 0, this_week: 0, this_month: 0, total: 0, score_distribution: {}, dimension_averages: [] });
    }

    const dailyMap = new Map<string, { total: number; free: number; paid: number; scores: number[]; }>();
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const weekAgo = new Date(now.getTime() - 7 * 86400000);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    let todayCount = 0, weekCount = 0, monthCount = 0;
    const dist = { '1-3': 0, '4-6': 0, '7-10': 0 };
    const dimSums = new Map<string, { sum: number; count: number }>();

    for (const r of reports) {
      const date = new Date(r.created_at).toISOString().split('T')[0];
      const isFree = !r.payment_id;
      const score = Number(r.overall_score || 0);

      if (!dailyMap.has(date)) dailyMap.set(date, { total: 0, free: 0, paid: 0, scores: [] });
      const d = dailyMap.get(date)!;
      d.total += 1;
      if (isFree) d.free += 1;
      else d.paid += 1;
      d.scores.push(score);

      if (date === today) todayCount++;
      if (new Date(r.created_at) >= weekAgo) weekCount++;
      if (new Date(r.created_at) >= monthStart) monthCount++;

      if (score <= 3) dist['1-3']++;
      else if (score <= 6) dist['4-6']++;
      else dist['7-10']++;

      if (r.dimensions && Array.isArray(r.dimensions)) {
        for (const dim of r.dimensions) {
          if (dim.name) {
            if (!dimSums.has(dim.name)) dimSums.set(dim.name, { sum: 0, count: 0 });
            const rec = dimSums.get(dim.name)!;
            rec.sum += (dim.score || 0);
            rec.count += 1;
          }
        }
      }
    }

    const daily = Array.from(dailyMap.entries())
      .map(([date, vals]) => ({
        date,
        total: vals.total,
        free: vals.free,
        paid: vals.paid,
        avg_score: vals.scores.length ? Math.round((vals.scores.reduce((a, b) => a + b, 0) / vals.scores.length) * 10) / 10 : 0,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const dimension_averages = DIMENSION_NAMES.map(name => {
      const rec = dimSums.get(name);
      return {
        name,
        avg: rec ? Math.round((rec.sum / rec.count) * 10) / 10 : 0,
        count: rec?.count || 0,
      };
    });

    return NextResponse.json({
      daily,
      today: todayCount,
      this_week: weekCount,
      this_month: monthCount,
      total: reports.length,
      score_distribution: dist,
      dimension_averages,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

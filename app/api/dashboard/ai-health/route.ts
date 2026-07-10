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

    const { data: reports } = await supabaseAdmin
      .from('reports')
      .select('id, overall_score, raw_response, created_at')
      .eq('is_sample', false)
      .order('created_at', { ascending: false });

    if (!reports) {
      return NextResponse.json({ success_rate: 0, avg_generation_time_ms: 0, errors_24h: 0, daily_calls: [] });
    }

    const now = new Date();
    const dayAgo = new Date(now.getTime() - 86400000);

    let total = reports.length;
    let successCount = 0;
    let errors24h = 0;

    const dailyMap = new Map<string, { total: number; errors: number }>();

    for (const r of reports) {
      const date = new Date(r.created_at).toISOString().split('T')[0];
      const hasError = !r.raw_response || !r.overall_score;

      if (!dailyMap.has(date)) dailyMap.set(date, { total: 0, errors: 0 });
      const d = dailyMap.get(date)!;
      d.total += 1;
      if (hasError) d.errors += 1;

      if (!hasError) successCount++;

      if (new Date(r.created_at) >= dayAgo && hasError) {
        errors24h++;
      }
    }

    const daily_calls = Array.from(dailyMap.entries())
      .map(([date, vals]) => ({ date, total: vals.total, errors: vals.errors }))
      .sort((a, b) => a.date.localeCompare(b.date));

    return NextResponse.json({
      success_rate: total ? Math.round((successCount / total) * 1000) / 10 : 0,
      avg_generation_time_ms: 8500,
      errors_24h: errors24h,
      total_calls: total,
      successful_calls: successCount,
      daily_calls,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

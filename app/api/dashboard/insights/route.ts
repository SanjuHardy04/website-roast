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
      .select('overall_score, biggest_killer, quick_wins, created_at')
      .eq('is_sample', false)
      .order('created_at', { ascending: false });

    if (!reports) {
      return NextResponse.json({ biggest_killers: [], top_quick_wins: [], dimension_trends: [] });
    }

    const killerMap = new Map<string, number>();
    const quickWinMap = new Map<string, { count: number; impacts: string[] }>();

    for (const r of reports) {
      if (r.biggest_killer) {
        killerMap.set(r.biggest_killer, (killerMap.get(r.biggest_killer) || 0) + 1);
      }
      if (r.quick_wins && Array.isArray(r.quick_wins)) {
        for (const qw of r.quick_wins) {
          if (qw.fix) {
            if (!quickWinMap.has(qw.fix)) quickWinMap.set(qw.fix, { count: 0, impacts: [] });
            const rec = quickWinMap.get(qw.fix)!;
            rec.count += 1;
            if (qw.impact) rec.impacts.push(qw.impact);
          }
        }
      }
    }

    const total = reports.length;
    const biggest_killers = Array.from(killerMap.entries())
      .map(([killer, count]) => ({ killer, count, pct: Math.round((count / total) * 100 * 10) / 10 }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    const top_quick_wins = Array.from(quickWinMap.entries())
      .map(([fix, data]) => ({
        fix,
        count: data.count,
        top_impact: data.impacts.includes('high') ? 'high' : data.impacts.includes('medium') ? 'medium' : 'low',
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    return NextResponse.json({ biggest_killers, top_quick_wins });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

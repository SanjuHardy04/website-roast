import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { safeRedisIncr } from '@/lib/redis';
import { getClientIp } from '@/lib/server-utils';

async function rateLimit(ip: string): Promise<boolean> {
  const key = `rl:report:${ip}:${Math.floor(Date.now() / 60000)}`;
  const count = await safeRedisIncr(key, 60);
  return count <= 100;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const ip = getClientIp(req);
    const allowed = await rateLimit(ip);
    if (!allowed) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const { id } = await params;
    if (!id) {
      return NextResponse.json({ error: 'Missing report ID' }, { status: 400 });
    }

    const { data: report, error } = await supabaseAdmin
      .from('reports')
      .select('id, overall_score, overall_summary, biggest_killer, quick_wins, dimensions, page_url, created_at, is_sample')
      .eq('id', id)
      .single();

    if (error || !report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    return NextResponse.json(report, {
      headers: {
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

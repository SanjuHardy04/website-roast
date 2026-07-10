import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getRedis } from '@/lib/redis';
import { getClientIp } from '@/lib/server-utils';

async function rateLimit(ip: string): Promise<boolean> {
  try {
    const key = `rl:report:${ip}:${Math.floor(Date.now() / 60000)}`;
    const redis = getRedis();
    const count = await redis.incr(key);
    if (count === 1) await redis.expire(key, 60);
    return count <= 100;
  } catch {
    return true;
  }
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

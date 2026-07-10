import { NextRequest, NextResponse } from 'next/server';
import { fetchAndExtractText } from '@/lib/url-fetcher';
import { safeRedisIncr } from '@/lib/redis';
import { getClientIp } from '@/lib/server-utils';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const key = `rl:fetch:${ip}:${Math.floor(Date.now() / 60000)}`;
    const count = await safeRedisIncr(key, 60);
    if (count > 30) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const { url } = await req.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const result = await fetchAndExtractText(url);

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

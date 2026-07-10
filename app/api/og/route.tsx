import { supabaseAdmin } from '@/lib/supabase';

export const runtime = 'edge';

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return new Response(renderOgSvg('RoastMyPage', 'AI-Powered Conversion Audit', 0, ''), {
        headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=3600' },
      });
    }

    const { data: report } = await supabaseAdmin
      .from('reports')
      .select('overall_score, overall_summary')
      .eq('id', id)
      .single();

    if (!report) {
      return new Response(renderOgSvg('Report Not Found', 'This audit report does not exist.', 0, '404'), {
        headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'no-cache' },
      });
    }

    const score = report.overall_score ?? 0;
    const summary = (report.overall_summary || 'Conversion audit complete.').substring(0, 120);

    return new Response(renderOgSvg(`Score: ${score}/10`, summary, score, id), {
      headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=3600' },
    });
  } catch {
    return new Response(renderOgSvg('RoastMyPage', 'AI-Powered Conversion Audit', 0, ''), {
      headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=3600' },
    });
  }
}

function renderOgSvg(title: string, subtitle: string, score: number, _id: string): string {
  const color = score >= 7 ? '#10B981' : score >= 5 ? '#F59E0B' : '#EF4444';
  const displayScore = typeof score === 'number' && score > 0 ? score.toFixed(1) : '';

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0A0A0A"/>
  <defs>
    <radialGradient id="g" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${color}" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#0A0A0A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  ${displayScore ? `
  <circle cx="600" cy="220" r="100" fill="none" stroke="${color}" stroke-width="12" opacity="0.3"/>
  <circle cx="600" cy="220" r="100" fill="none" stroke="${color}" stroke-width="12" stroke-dasharray="${(score / 10) * 628}" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90 600 220)"/>
  <text x="600" y="240" font-family="system-ui, sans-serif" font-size="64" font-weight="900" fill="white" text-anchor="middle">${displayScore}</text>
  <text x="600" y="270" font-family="system-ui, sans-serif" font-size="20" fill="#A1A1AA" text-anchor="middle">/ 10</text>
  ` : `
  <text x="600" y="240" font-family="system-ui, sans-serif" font-size="48" font-weight="900" fill="white" text-anchor="middle">RoastMyPage</text>
  `}
  <text x="80" y="${displayScore ? '380' : '340'}" font-family="system-ui, sans-serif" font-size="36" font-weight="700" fill="white">${escapeXml(title)}</text>
  <text x="80" y="${displayScore ? '440' : '400'}" font-family="system-ui, sans-serif" font-size="24" fill="#A1A1AA">${escapeXml(subtitle)}</text>
  <rect x="80" y="520" width="200" height="6" rx="3" fill="${color}"/>
  <text x="80" y="560" font-family="system-ui, sans-serif" font-size="18" fill="#52525B">roastmypage.com</text>
</svg>`;
}

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

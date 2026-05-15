import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { report_id, email } = await req.json();

    if (!report_id || !email) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      return NextResponse.json({ error: 'Email service not configured. Set WEB3FORMS_ACCESS_KEY.' }, { status: 500 });
    }

    // Fetch report data
    const { data: report, error: fetchError } = await supabaseAdmin
      .from('reports')
      .select('*')
      .eq('id', report_id)
      .single();

    if (fetchError || !report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    const appUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || '';
    const reportLink = `${appUrl}/report/${report_id}`;

    // Format dimensions as readable text
    const dimensionsText = report.dimensions
      .map((dim: any) => {
        let text = `${dim.icon} ${dim.name}: ${dim.score}/10\n   ${dim.reason}`;
        if (dim.rewrite) text += `\n   Fix: ${dim.rewrite}`;
        return text;
      })
      .join('\n\n');

    // Format quick wins as readable text
    const quickWinsText = (report.quick_wins || [])
      .sort((a: any, b: any) => a.rank - b.rank)
      .map((w: any) => `${w.rank}. ${w.fix} [Impact: ${w.impact}]`)
      .join('\n');

    // Send via Web3Forms
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Your landing page scored ${report.overall_score}/10`,
        from_name: 'RoastMyPage',
        email: email,
        'Report Score': `${report.overall_score}/10`,
        'Summary': report.overall_summary,
        'Biggest Killer': report.biggest_killer,
        'Dimensions': dimensionsText,
        'Quick Wins': quickWinsText,
        'View Full Report': reportLink,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Web3Forms HTTP ${response.status}:`, errorText.slice(0, 500));
      return NextResponse.json({
        error: `Email service error (HTTP ${response.status})`,
        detail: errorText.slice(0, 200),
      }, { status: 502 });
    }

    const responseText = await response.text();
    let result: any;
    try {
      result = JSON.parse(responseText);
    } catch {
      console.error('Web3Forms non-JSON response:', responseText.slice(0, 500));
      return NextResponse.json({
        error: 'Email service returned an invalid response',
        detail: responseText.slice(0, 200),
      }, { status: 502 });
    }

    if (!result.success) {
      console.error('Web3Forms Error:', JSON.stringify(result, null, 2));
      return NextResponse.json({ error: result.message || 'Failed to send email' }, { status: 500 });
    }

    // Log to email_deliveries (non-critical)
    try {
      await supabaseAdmin.from('email_deliveries').insert({
        report_id,
        email,
        status: 'sent',
        resend_id: null,
        sent_at: new Date().toISOString()
      });
    } catch (dbErr) {
      console.error('Failed to log email delivery:', dbErr);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Send Email Error:', error);
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

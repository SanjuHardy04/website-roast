import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getResend } from '@/lib/resend';

export async function POST(req: NextRequest) {
  try {
    const { report_id, email } = await req.json();

    if (!report_id || !email) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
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

    // Generate HTML
    const emailHtml = `
      <div style="background-color: #0A0A0B; color: #F4F4F5; font-family: sans-serif; padding: 40px 20px;">
        <h1 style="color: white; margin-bottom: 20px;">RoastMyPage Audit</h1>
        <p>Your landing page scored <strong style="font-size: 24px; color: ${report.overall_score >= 7 ? '#22C55E' : report.overall_score >= 5 ? '#F59E0B' : '#FF4D4D'};">${report.overall_score}/10</strong></p>
        <p><strong>Biggest Conversion Killer:</strong> ${report.biggest_killer}</p>
        
        <h2 style="color: white; margin-top: 30px;">Dimensions</h2>
        ${report.dimensions.map((dim: any) => `
          <div style="margin-bottom: 15px; padding: 10px; border-left: 2px solid ${dim.score >= 7 ? '#22C55E' : dim.score >= 5 ? '#F59E0B' : '#FF4D4D'}; background-color: #111114;">
            <p style="margin: 0;"><strong>${dim.icon} ${dim.name}: ${dim.score}/10</strong></p>
            <p style="margin: 5px 0 0 0; color: #71717A;">${dim.reason}</p>
            ${dim.rewrite ? `<p style="margin: 10px 0 0 0; padding: 10px; background-color: rgba(255, 77, 77, 0.1); color: #FF4D4D;">💡 <strong>Fix:</strong> ${dim.rewrite}</p>` : ''}
          </div>
        `).join('')}
        
        <div style="margin-top: 40px;">
          <a href="${process.env.NEXT_PUBLIC_APP_URL || ''}/report/${report_id}" style="background-color: white; color: black; padding: 12px 24px; text-decoration: none; font-weight: bold; border-radius: 4px;">View Full Interactive Report</a>
        </div>
      </div>
    `;

    const { data, error } = await getResend().emails.send({
      from: 'RoastMyPage <hello@roastmypage.com>',
      to: [email],
      subject: `Your landing page scored ${report.overall_score}/10 — here's why`,
      html: emailHtml,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    // Save to email_deliveries
    await supabaseAdmin.from('email_deliveries').insert({
      report_id,
      email,
      status: 'sent',
      resend_id: data?.id,
      sent_at: new Date().toISOString()
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Send Email Error:', error);
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

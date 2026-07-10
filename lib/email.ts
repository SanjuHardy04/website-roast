import { getResend } from './resend';
import { supabaseAdmin } from './supabase';

export async function sendReportEmail(params: {
  email: string;
  reportId: string;
  pageUrl?: string | null;
  score: number;
  summary: string;
  biggestKiller: string;
}) {
  const { email, reportId, pageUrl, score, summary, biggestKiller } = params;

  if (!process.env.RESEND_API_KEY) return;

  const reportUrl = `https://roastmypage.com/report/${reportId}`;
  const emoji = score >= 7 ? '🟢' : score >= 5 ? '🟡' : '🔴';

  try {
    const resend = getResend();

    const { data, error } = await resend.emails.send({
      from: 'RoastMyPage <reports@roastmypage.com>',
      to: email,
      subject: `Your conversion audit score: ${score}/10 ${emoji}`,
      html: `
        <div style="font-family: -apple-system, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0A0A; color: #fff; padding: 40px; border-radius: 16px;">
          <h1 style="font-size: 28px; font-weight: 900; margin: 0 0 8px;">RoastMyPage</h1>
          <p style="color: #A1A1AA; margin: 0 0 32px;">Your conversion audit is ready</p>

          <div style="text-align: center; margin-bottom: 32px;">
            <div style="font-size: 64px; font-weight: 900; color: ${score >= 7 ? '#10B981' : score >= 5 ? '#F59E0B' : '#EF4444'};">${score}/10</div>
            <p style="color: #A1A1AA;">Overall Conversion Score</p>
          </div>

          <div style="background: rgba(255,255,255,0.05); border-radius: 12px; padding: 24px; margin-bottom: 24px;">
            <p style="margin: 0 0 4px; color: #A1A1AA; font-size: 12px;">SUMMARY</p>
            <p style="margin: 0; font-size: 16px; line-height: 1.5;">${summary}</p>
          </div>

          <div style="background: rgba(239,68,68,0.1); border-radius: 12px; padding: 24px; margin-bottom: 32px;">
            <p style="margin: 0 0 4px; color: #EF4444; font-size: 12px;">BIGGEST CONVERSION KILLER</p>
            <p style="margin: 0; font-size: 16px; line-height: 1.5;">${biggestKiller}</p>
          </div>

          ${pageUrl ? `<p style="color: #52525B; font-size: 14px; margin-bottom: 24px;">Audited: ${pageUrl}</p>` : ''}

          <a href="${reportUrl}" style="display: inline-block; background: white; color: black; text-decoration: none; padding: 14px 32px; border-radius: 12px; font-weight: 700; font-size: 16px;">View Full Report</a>

          <p style="color: #52525B; font-size: 12px; margin-top: 32px;">RoastMyPage — AI-powered conversion audits</p>
        </div>
      `,
    });

    if (error) throw error;

    await supabaseAdmin.from('email_deliveries').insert({
      report_id: reportId,
      email,
      status: 'sent',
      resend_id: data?.id,
      sent_at: new Date().toISOString(),
    });
  } catch (err) {
    try {
      await supabaseAdmin.from('email_deliveries').insert({
        report_id: reportId,
        email,
        status: 'failed',
        sent_at: new Date().toISOString(),
      });
    } catch {}
  }
}

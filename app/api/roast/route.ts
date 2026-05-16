import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { generateRoastWithFallback } from '@/lib/provider';
import { fetchAndExtractText } from '@/lib/url-fetcher';
import { generateHash } from '@/lib/utils';
import { getRedis } from '@/lib/redis';

// Set max duration for Vercel
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { analysis_token, page_url, page_text, is_free = false } = await req.json();

    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';

    // === GLOBAL DAILY LIMIT (30 reports/day) ===
    const today = new Date().toISOString().split('T')[0];
    const globalKey = `global:${today}`;
    const globalCount = await getRedis().incr(globalKey);
    if (globalCount === 1) {
      await getRedis().expire(globalKey, 86400); // 24 hours
    }
    if (globalCount > 30) {
      return NextResponse.json({
        error: "All slots full today. We serve 30 reports/day to maintain quality. Try again tomorrow.",
        slots_remaining: 0
      }, { status: 503 });
    }

    // === FREE USER RATE LIMITING (1 report/IP/day) ===
    if (is_free) {
      const rlKey = `rl:${ip}:${today}`;
      const count = await getRedis().incr(rlKey);
      if (count === 1) {
        await getRedis().expire(rlKey, 86400); // 24 hours
      }
      if (count > 1) {
        return NextResponse.json({
          error: "Limit reached. Maximum 1 free audit per day. Try tomorrow or upgrade.",
          slots_remaining: 30 - globalCount
        }, { status: 429 });
      }
    }

    let paymentId = null;
    let reportCount = 0;

    if (!is_free) {
      if (!analysis_token) {
        return NextResponse.json({ error: "Missing analysis token" }, { status: 400 });
      }

      // Verify token
      const { data: payment, error: tokenError } = await supabaseAdmin
        .from('payments')
        .select('id, status, token_expires_at')
        .eq('analysis_token', analysis_token)
        .single();

      if (tokenError || !payment) {
        return NextResponse.json({ error: "Invalid token" }, { status: 403 });
      }

      if (new Date(payment.token_expires_at) < new Date()) {
        return NextResponse.json({ error: "Token expired" }, { status: 403 });
      }
      
      // Enforce 3 reports per payment token
      const { data: existingReports, count } = await supabaseAdmin
        .from('reports')
        .select('id', { count: 'exact' })
        .eq('payment_id', payment.id);
      reportCount = count || 0;

      if (reportCount && reportCount >= 3) {
        return NextResponse.json({
          error: "All 3 reports used. Purchase a new audit to continue.",
          reports_used: reportCount,
          reports_remaining: 0
        }, { status: 403 });
      }

      paymentId = payment.id;
    }

    // Resolve Context
    let finalContent = "";
    if (page_url) {
      const extracted = await fetchAndExtractText(page_url);
      if (!extracted.success) {
        return NextResponse.json({ error: extracted.error || "Cannot access that URL directly. Please copy and paste your page text instead." }, { status: 400 });
      }
      finalContent = `Title: ${extracted.title}\nMeta: ${extracted.metaDescription}\n\nContent:\n${extracted.text}`;
    } else if (page_text) {
      finalContent = page_text.substring(0, 8000); // Limit to 8k chars
    } else {
      return NextResponse.json({ error: "Provide either page_url or page_text" }, { status: 400 });
    }

    if (finalContent.length < 50) {
      return NextResponse.json({ error: "Not enough content provided to analyze." }, { status: 400 });
    }

    const contentHash = generateHash(finalContent);

    // Demo mode — skip AI call, return fake report
    const isDemo = process.env.DEMO_MODE === 'true';
    let parsedData: any;
    let aiError: string | null = null;
    let provider: string | null | undefined;

    if (isDemo) {
      console.log("DEMO MODE — returning fake report");
      parsedData = {
        overall_score: 3.5,
        overall_summary: "This landing page has significant conversion issues. The headline is unclear, the CTA is weak, and there's no social proof visible above the fold.",
        biggest_killer: "No clear value proposition — visitors can't tell what you do in 3 seconds.",
        dimensions: [
          { name: "Headline Clarity", score: 3, icon: "📰", reason: "Headline is vague and doesn't communicate value.", rewrite: "Try: 'Get Your Landing Page Roasted by AI in 60 Seconds'" },
          { name: "CTA Strength", score: 2, icon: "🎯", reason: "CTA button blends into the page and lacks urgency.", rewrite: "Use contrasting color and action verb: 'Start Free Audit'" },
          { name: "Social Proof", score: 1, icon: "⭐", reason: "No testimonials, logos, or trust signals visible.", rewrite: "Add 'Trusted by 200+ founders' with logos" },
          { name: "Value Proposition", score: 3, icon: "💎", reason: "Benefits are buried below the fold.", rewrite: "Move key benefits to hero section" },
          { name: "Visual Hierarchy", score: 4, icon: "👁️", reason: "Too many competing elements distract from the main action.", rewrite: "Reduce visual clutter, increase CTA size" },
          { name: "Mobile Experience", score: 5, icon: "📱", reason: "Mobile layout is acceptable but text is small.", rewrite: "Increase base font to 16px minimum" },
          { name: "Page Speed", score: 6, icon: "⚡", reason: "Load time is acceptable but could be faster.", rewrite: "Compress images and lazy load below-fold content" },
          { name: "Trust Signals", score: 2, icon: "🔒", reason: "No security badges or guarantees visible.", rewrite: "Add SSL badge and money-back guarantee" },
          { name: "Copy Persuasion", score: 3, icon: "✍️", reason: "Copy focuses on features, not benefits.", rewrite: "Rewrite using PAS framework: Problem-Agitate-Solve" },
          { name: "Friction Points", score: 4, icon: "🚧", reason: "Form has too many fields.", rewrite: "Reduce form to email only for first step" }
        ],
        quick_wins: [
          { rank: 1, fix: "Add a clear headline with your main benefit", impact: "high" },
          { rank: 2, fix: "Add 3 customer testimonials with photos", impact: "high" },
          { rank: 3, fix: "Make CTA button larger and use contrasting color", impact: "medium" },
          { rank: 4, fix: "Add trust badges below the CTA", impact: "medium" },
          { rank: 5, fix: "Reduce form fields to email only", impact: "low" }
        ]
      };
    } else {
      const aiResult = await generateRoastWithFallback({
        pageText: finalContent,
        pageUrl: page_url,
      });
      parsedData = aiResult.data;
      aiError = aiResult.error;
      provider = aiResult.provider;
    }

    console.log(`AI Provider: ${provider || "demo"}`, aiError ? `Error: ${aiError}` : "Success");
    console.log("Parsed Data:", parsedData ? `Score: ${parsedData.overall_score}` : "null");

    if (aiError || !parsedData) {
      console.error("AI Error:", aiError);
      return NextResponse.json({ error: aiError || "Analysis failed" }, { status: 500 });
    }

    const { data: report, error: insertError } = await supabaseAdmin
      .from('reports')
      .insert({
        payment_id: paymentId,
        page_url: page_url || null,
        page_text_hash: contentHash,
        overall_score: parsedData.overall_score,
        overall_summary: parsedData.overall_summary,
        biggest_killer: parsedData.biggest_killer,
        quick_wins: parsedData.quick_wins,
        dimensions: parsedData.dimensions,
        raw_response: JSON.stringify(parsedData),
        is_sample: false
      })
      .select('id')
      .single();

    if (insertError) {
      console.error("Supabase insert error:", insertError);
      return NextResponse.json({ error: "Failed to save report" }, { status: 500 });
    }

    console.log("Report created:", report?.id);

    return NextResponse.json({
      report_id: report.id,
      result: parsedData,
      slots_remaining: 30 - globalCount,
      reports_used: is_free ? 1 : (reportCount ? reportCount + 1 : 1),
      reports_remaining: is_free ? 0 : Math.max(0, 3 - (reportCount ? reportCount + 1 : 1))
    });

  } catch (error: any) {
    console.error('Roast API Error:', error);
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

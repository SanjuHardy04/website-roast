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

    // Rate Limiting - disabled for testing
    // if (is_free) {
    //   const rlKey = `rl_${ip}`;
    //   const count = await getRedis().incr(rlKey);
    //   if (count === 1) {
    //     await getRedis().expire(rlKey, 86400); // 24 hours
    //   }
    //   if (count > 3) {
    //     return NextResponse.json({ error: "Limit reached. Maximum 3 free roasts per day." }, { status: 429 });
    //   }
    // }

    let paymentId = null;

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
      
      // We could also check if token was already used by querying reports, but 
      // allowing revisiting/re-running with a valid un-expired token might be okay for 7 days.
      // Let's enforce 1 report per payment to be safe.
      const { data: existingReport } = await supabaseAdmin
        .from('reports')
        .select('id')
        .eq('payment_id', payment.id)
        .single();
        
      if (existingReport) {
         // Returning existing report ID maybe? Or error.
         // Or error "Already used"
         return NextResponse.json({ error: "Token already used. Refresh to view your report." }, { status: 403 });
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

    const { data: parsedData, error: aiError, provider } = await generateRoastWithFallback({
      pageText: finalContent,
      pageUrl: page_url,
    });

    console.log(`AI Provider: ${provider || "none"}`, aiError ? `Error: ${aiError}` : "Success");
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
      result: parsedData
    });

  } catch (error: any) {
    console.error('Roast API Error:', error);
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

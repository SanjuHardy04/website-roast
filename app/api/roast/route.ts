import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getAnthropic, ROAST_SYSTEM_PROMPT } from '@/lib/claude';
import { fetchAndExtractText } from '@/lib/url-fetcher';
import { generateHash } from '@/lib/utils';
import { getRedis } from '@/lib/redis';

// Set max duration for Vercel
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { analysis_token, page_url, page_text, is_free = false } = await req.json();

    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';

    // Rate Limiting for Free users / General Abuse
    if (is_free) {
      const rlKey = `rl_${ip}`;
      const count = await getRedis().incr(rlKey);
      if (count === 1) {
        await getRedis().expire(rlKey, 86400); // 24 hours
      }
      if (count > 3) {
        return NextResponse.json({ error: "Limit reached. Maximum 3 free roasts per day." }, { status: 429 });
      }
    }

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

    // Stream from Anthropic
    const responseStream = await getAnthropic().messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 4000,
      temperature: 0.1, // Low temp for reliable JSON
      system: ROAST_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Analyze the following landing page content and return the JSON report.\n\n${finalContent}`
        }
      ],
      stream: true,
    });

    const stream = new ReadableStream({
      async start(controller) {
        let rawJson = "";
        try {
          for await (const chunk of responseStream) {
            if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
              const text = chunk.delta.text;
              rawJson += text;
              
              // We stream raw text back so the client sees typing
              controller.enqueue(new TextEncoder().encode(JSON.stringify({ type: 'delta', text }) + '\n'));
            }
          }
          
          // Once complete, parse JSON and save to Supabase
          try {
            const parsedData = JSON.parse(rawJson);
            
            // Generate report ID client expects? No, we give it to them at the end.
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
                raw_response: rawJson,
                is_sample: is_free
              })
              .select('id')
              .single();

            if (insertError) {
              console.error("Supabase insert error:", insertError);
              controller.enqueue(new TextEncoder().encode(JSON.stringify({ type: 'error', message: 'Failed to save report' }) + '\n'));
            } else {
              controller.enqueue(new TextEncoder().encode(JSON.stringify({ type: 'complete', report_id: report.id, result: parsedData }) + '\n'));
            }

          } catch (parseError) {
            console.error("Failed to parse Claude JSON:", rawJson, parseError);
            controller.enqueue(new TextEncoder().encode(JSON.stringify({ type: 'error', message: 'Analysis failed due to invalid format. Please try again.' }) + '\n'));
          }

        } catch (streamError) {
          console.error("Stream error:", streamError);
          controller.enqueue(new TextEncoder().encode(JSON.stringify({ type: 'error', message: 'Stream interrupted' }) + '\n'));
        } finally {
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'application/x-ndjson',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error: any) {
    console.error('Roast API Error:', error);
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

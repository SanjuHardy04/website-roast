import Groq from "groq-sdk";
import { ROAST_SYSTEM_PROMPT, buildUserPrompt, validateReport } from "./claude";
import type { RoastReport } from "./claude";

let groq: Groq | null = null;

function getGroq(): Groq {
  if (!groq) {
    groq = new Groq({ apiKey: process.env.GROQ_API_KEY || "" });
  }
  return groq;
}

export async function generateRoast(input: {
  pageText: string;
  pageUrl?: string;
  pageTitle?: string;
  metaDescription?: string;
}): Promise<{ data: RoastReport | null; error: string | null }> {
  try {
    const userPrompt = buildUserPrompt(input);

    const response = await getGroq().chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: ROAST_SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 4096,
      temperature: 0.2,
      response_format: { type: "json_object" },
    });

    const rawText = response.choices[0]?.message?.content || "";
    const cleaned = rawText
      .trim()
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      // Convert ES2015 unicode escapes {XXXX} to standard JSON \uXXXX
      .replace(/\\u\{([0-9A-Fa-f]+)\}/g, (_: string, hex: string) => {
        const cp = parseInt(hex, 16);
        if (cp <= 0xFFFF) return `\\u${cp.toString(16).padStart(4, '0')}`;
        // For codepoints above BMP, encode as surrogate pair
        const hi = Math.floor((cp - 0x10000) / 0x400) + 0xD800;
        const lo = ((cp - 0x10000) % 0x400) + 0xDC00;
        return `\\u${hi.toString(16).padStart(4, '0')}\\u${lo.toString(16).padStart(4, '0')}`;
      });

    const parsed: RoastReport = JSON.parse(cleaned);

    const validated = validateReport(parsed);
    if (!validated.valid) {
      return { data: null, error: `Report structure invalid: ${validated.reason}` };
    }

    return { data: parsed, error: null };
  } catch (err: any) {
    // Groq returns failed_generation when JSON validation fails server-side
    const failedGen = err?.error?.failed_generation || err?.failed_generation;
    if (failedGen) {
      try {
        const cleaned = failedGen
          .replace(/\\u\{([0-9A-Fa-f]+)\}/g, (_: string, hex: string) => {
            const cp = parseInt(hex, 16);
            if (cp <= 0xFFFF) return `\\u${cp.toString(16).padStart(4, '0')}`;
            const hi = Math.floor((cp - 0x10000) / 0x400) + 0xD800;
            const lo = ((cp - 0x10000) % 0x400) + 0xDC00;
            return `\\u${hi.toString(16).padStart(4, '0')}\\u${lo.toString(16).padStart(4, '0')}`;
          });
        const parsed: RoastReport = JSON.parse(cleaned);
        const validated = validateReport(parsed);
        if (validated.valid) {
          return { data: parsed, error: null };
        }
      } catch { /* ignore parse failure */ }
    }
    return {
      data: null,
      error: `Groq Error: ${err instanceof Error ? err.message : "Unknown error"}`,
    };
  }
}

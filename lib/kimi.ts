import OpenAI from "openai";
import { ROAST_SYSTEM_PROMPT, buildUserPrompt, validateReport } from "./claude";
import type { RoastReport } from "./claude";

let kimi: OpenAI | null = null;

function getKimi(): OpenAI {
  if (!kimi) {
    kimi = new OpenAI({
      apiKey: process.env.KIMI_API_KEY || "",
      baseURL: "https://api.moonshot.cn/v1",
    });
  }
  return kimi;
}

export async function generateRoast(input: {
  pageText: string;
  pageUrl?: string;
  pageTitle?: string;
  metaDescription?: string;
}): Promise<{ data: RoastReport | null; error: string | null }> {
  try {
    const userPrompt = buildUserPrompt(input);

    const response = await getKimi().chat.completions.create({
      model: "kimi-k2-0711-preview",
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
      .replace(/\\u\{([0-9A-Fa-f]+)\}/g, (_: string, hex: string) => {
        const cp = parseInt(hex, 16);
        if (cp <= 0xFFFF) return `\\u${cp.toString(16).padStart(4, '0')}`;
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
    const status = err?.status || err?.response?.status;
    const msg = err instanceof Error ? err.message : "Unknown error";
    return {
      data: null,
      error: `Kimi Error${status ? ` (${status})` : ""}: ${msg}`,
    };
  }
}

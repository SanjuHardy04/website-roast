import { GoogleGenAI } from "@google/genai";
import { ROAST_SYSTEM_PROMPT, buildUserPrompt, validateReport } from "./claude";
import type { RoastReport } from "./claude";

let ai: GoogleGenAI | null = null;

function getAI(): GoogleGenAI {
  if (!ai) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
  }
  return ai;
}

export async function generateRoast(input: {
  pageText: string;
  pageUrl?: string;
  pageTitle?: string;
  metaDescription?: string;
}): Promise<{ data: RoastReport | null; error: string | null }> {
  try {
    const userPrompt = buildUserPrompt(input);

    const response = await getAI().models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        { role: "user", parts: [{ text: `${ROAST_SYSTEM_PROMPT}\n\n${userPrompt}` }] }
      ],
      config: {
        maxOutputTokens: 4096,
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    });

    const rawText = response.text;
    if (!rawText) {
      return { data: null, error: 'Empty response from Gemini' };
    }
    const cleaned = rawText.replace(/\\u\{([0-9A-Fa-f]+)\}/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)));
    const parsed: RoastReport = JSON.parse(cleaned);

    const validated = validateReport(parsed);
    if (!validated.valid) {
      return { data: null, error: `Report structure invalid: ${validated.reason}` };
    }

    return { data: parsed, error: null };
  } catch (err) {
    return {
      data: null,
      error: `Gemini Error: ${err instanceof Error ? err.message : "Unknown error"}`,
    };
  }
}

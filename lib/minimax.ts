import { ROAST_SYSTEM_PROMPT, buildUserPrompt, validateReport } from "./claude";
import type { RoastReport } from "./claude";

const MISTRAL_API_KEY = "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";
const MISTRAL_MODEL = "openchat/openchat-7b:free";

export async function generateRoast(input: {
  pageText: string;
  pageUrl?: string;
  pageTitle?: string;
  metaDescription?: string;
}): Promise<{ data: RoastReport | null; error: string | null }> {
  try {
    const userPrompt = buildUserPrompt(input);

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${MISTRAL_API_KEY}`,
      },
      body: JSON.stringify({
        model: MISTRAL_MODEL,
        messages: [
          { role: "system", content: ROAST_SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
        max_tokens: 2500,
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return {
        data: null,
        error: `Mistral API error: ${response.status} - ${errorText}`,
      };
    }

    const result = await response.json();
    const rawText = result.choices?.[0]?.message?.content || "";

    const cleaned = rawText
      .trim()
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "");

    const parsed: RoastReport = JSON.parse(cleaned);

    const validated = validateReport(parsed);
    if (!validated.valid) {
      return {
        data: null,
        error: `Report structure invalid: ${validated.reason}`,
      };
    }

    return { data: parsed, error: null };
  } catch (err) {
    if (err instanceof SyntaxError) {
      return {
        data: null,
        error: "AI returned invalid JSON. Please retry.",
      };
    }
    return {
      data: null,
      error: `Unexpected error during analysis: ${err instanceof Error ? err.message : "Unknown error"}`,
    };
  }
}

export function getMistral() {
  return { generateRoast };
}
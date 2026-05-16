import { generateRoast as groqRoast } from "./groq";
import { generateRoast as kimiRoast } from "./kimi";
import { generateRoast as geminiRoast } from "./gemini";
import type { RoastReport } from "./claude";

type ProviderName = "groq" | "kimi" | "gemini";

interface RoastInput {
  pageText: string;
  pageUrl?: string;
  pageTitle?: string;
  metaDescription?: string;
}

interface RoastResult {
  data: RoastReport | null;
  error: string | null;
  provider: ProviderName | null;
}

// In-memory rate limit state (resets on cold start — that's fine, starts fresh with Groq)
const disabledUntil: Partial<Record<ProviderName, number>> = {};

const PROVIDER_ORDER: ProviderName[] = ["groq", "kimi", "gemini"];

const providers: Record<ProviderName, typeof groqRoast> = {
  groq: groqRoast,
  kimi: kimiRoast,
  gemini: geminiRoast,
};

/**
 * Parse retry time from Groq-style error messages like "try again in 1h11m16.8s"
 * Returns milliseconds, or a default of 60 seconds if parsing fails.
 */
function parseRetryTime(errorMsg: string): number {
  const match = errorMsg.match(/try again in\s+(?:(\d+)h)?(?:(\d+)m)?(?:(\d+(?:\d+)?)s)?/i);
  if (!match) return 60_000; // default 60s

  const hours = parseInt(match[1] || "0", 10);
  const minutes = parseInt(match[2] || "0", 10);
  const seconds = parseFloat(match[3] || "0");

  return (hours * 3600 + minutes * 60 + seconds) * 1000;
}

function isRateLimitError(error: string): boolean {
  return error.includes("429") || error.includes("rate_limit") || error.includes("Rate limit");
}

function isAuthError(error: string): boolean {
  return error.includes("401") || error.includes("403") || error.includes("Invalid Authentication") || error.includes("Unauthorized");
}

export async function generateRoastWithFallback(input: RoastInput): Promise<RoastResult> {
  const now = Date.now();
  const tried: string[] = [];

  for (const name of PROVIDER_ORDER) {
    // Skip if temporarily disabled due to rate limit
    if (disabledUntil[name] && now < disabledUntil[name]) {
      tried.push(`${name} (rate limited until ${new Date(disabledUntil[name]).toISOString()})`);
      continue;
    }

    const result = await providers[name](input);

    if (result.error && isRateLimitError(result.error)) {
      const retryMs = parseRetryTime(result.error);
      disabledUntil[name] = Date.now() + retryMs;
      tried.push(`${name} (rate limited)`);
      continue;
    }

    if (result.error && isAuthError(result.error)) {
      tried.push(`${name} (auth error)`);
      continue;
    }

    if (result.error) {
      tried.push(`${name} (error: ${result.error.slice(0, 50)})`);
      continue;
    }

    return { ...result, provider: name };
  }

  return {
    data: null,
    error: "Our AI is currently at capacity. Please try again in a few minutes.",
    provider: null,
  };
}

import { generateRoast as openrouterRoast } from "./openrouter";
import type { RoastReport } from "./claude";

interface RoastInput {
  pageText: string;
  pageUrl?: string;
  pageTitle?: string;
  metaDescription?: string;
}

interface RoastResult {
  data: RoastReport | null;
  error: string | null;
}

export async function generateRoastWithFallback(input: RoastInput): Promise<RoastResult> {
  return openrouterRoast(input);
}

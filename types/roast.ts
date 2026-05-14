export type Impact = 'high' | 'medium' | 'low';

export interface QuickWin {
  rank: number;
  fix: string;
  impact: Impact;
}

export interface DimensionScore {
  id: string; // snake_case identifier
  name: string;
  score: number; // 1-10
  reason: string;
  rewrite: string | null;
  icon: string;
}

export interface RoastReport {
  overall_score: number;
  overall_summary: string;
  biggest_killer: string;
  quick_wins: QuickWin[];
  dimensions: DimensionScore[];
}

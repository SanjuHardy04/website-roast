export type Impact = 'high' | 'medium' | 'low';

export interface QuickWin {
  rank: number;
  fix: string;
  impact: Impact;
}

export interface DimensionScore {
  id: string;
  name: string;
  score: number;
  evidence?: string;
  reason: string;
  rewrite: string | null;
  icon: string;
}

export interface RoastReport {
  overall_score: number;
  overall_summary: string;
  biggest_killer: string;
  confidence?: 'high' | 'medium' | 'low';
  content_warning?: string | null;
  quick_wins: QuickWin[];
  dimensions: DimensionScore[];
}
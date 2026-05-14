'use client';

import { RoastReport } from '@/types/roast';
import { ScoreRing } from './ScoreRing';
import { ScoreCard } from './ScoreCard';
import { QuickWins } from './QuickWins';

interface ReportViewProps {
  reportId?: string;
  report: RoastReport;
  url?: string;
  isSample?: boolean;
}

export function ReportView({ reportId, report, url, isSample }: ReportViewProps) {
  if (!report) return null;

  return (
    <div className="report-container relative pb-32" id="report-content">
      {isSample && (
        <div className="bg-accent/10 border border-accent rounded-lg p-4 mb-8 text-center text-sm font-medium text-accent">
          This is a sample report. Your actual report will be bespoke to your landing page.
        </div>
      )}

      {/* Header section */}
      <div className="text-center mb-16 pt-8">
        <h1 className="text-3xl font-display font-medium text-white mb-2">Diagnostic Report</h1>
        {url && <p className="text-zinc-500 font-mono text-sm max-w-xl mx-auto truncate px-4">{url}</p>}
      </div>

      {/* Hero Score Section */}
      <div className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto mb-20 bg-surface border border-border rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Glow behind ring */}
        <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-64 h-64 bg-accent opacity-5 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="flex justify-center md:justify-end md:pr-12 border-b md:border-b-0 md:border-r border-zinc-800 pb-8 md:pb-0">
          <ScoreRing score={report.overall_score} />
        </div>
        
        <div className="text-center md:text-left md:pl-4">
          <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4">Bottom Line</h2>
          <p className="text-xl md:text-2xl font-display font-medium leading-relaxed text-white">
            "{report.overall_summary}"
          </p>
        </div>
      </div>

      {/* Biggest Killer Alert */}
      <div className="max-w-4xl mx-auto mb-16 bg-[#1A0505] border-l-4 border-l-accent border border-red-900/30 rounded-r-lg p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
        <div className="w-16 h-16 rounded-full bg-red-950/50 flex items-center justify-center text-2xl flex-shrink-0 animate-pulse">
          🚨
        </div>
        <div>
          <h3 className="text-red-500 font-bold mb-1 text-sm uppercase tracking-widest">Critical Bottleneck</h3>
          <p className="text-white text-lg font-medium">{report.biggest_killer}</p>
        </div>
      </div>

      {/* Dimensions Grid */}
      <div className="mb-20">
        <h2 className="text-2xl font-display font-bold text-center mb-12 relative inline-block left-1/2 -translate-x-1/2">
          The 10 Dimensions
          <div className="absolute -bottom-4 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-zinc-500 to-transparent"></div>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {report.dimensions.map((dim, i) => (
            <ScoreCard key={dim.id} score={dim} index={i} />
          ))}
        </div>
      </div>

      {/* Quick Wins */}
      <div className="max-w-3xl mx-auto mb-16">
        <QuickWins wins={report.quick_wins} />
      </div>

    </div>
  );
}

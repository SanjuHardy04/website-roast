'use client';

import { motion } from 'motion/react';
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
      {/* Sample badge */}
      {isSample && (
        <motion.div
          className="glass-card inline-block mx-auto mb-8 px-6 py-3"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <motion.div
              className="w-2 h-2 rounded-full bg-emerald-500"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-sm font-medium text-emerald-400">Sample Report</span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">Your actual report will be bespoke to your landing page.</p>
        </motion.div>
      )}

      {/* Header section */}
      <motion.div
        className="text-center mb-16 pt-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Diagnostic Report
        </motion.h1>
        {url && (
          <motion.p
            className="font-mono text-sm text-zinc-500 max-w-xl mx-auto truncate px-4 glass-card inline-block py-2 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {url}
          </motion.p>
        )}
      </motion.div>

      {/* Hero Score Section */}
      <motion.div
        className="glass-card p-8 md:p-12 max-w-4xl mx-auto mb-20 relative overflow-hidden"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {/* Animated background glow */}
        <motion.div
          className="absolute -left-32 top-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center md:justify-end md:pr-12 border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.1)] pb-8 md:pb-0">
            <ScoreRing score={report.overall_score} />
          </div>
          
          <div className="text-center md:text-left md:pl-4">
            <motion.div
              className="flex items-center gap-2 mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Bottom Line</h2>
            </motion.div>
            <motion.p
              className="text-xl md:text-2xl font-medium leading-relaxed text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              "{report.overall_summary}"
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Biggest Killer Alert */}
      <motion.div
        className="max-w-4xl mx-auto mb-16 glass-card border-red-500/30 p-6"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        whileHover={{ scale: 1.01 }}
      >
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <motion.div
            className="w-16 h-16 rounded-xl glass flex items-center justify-center text-2xl flex-shrink-0"
            animate={{ boxShadow: ['0 0 20px rgba(239, 68, 68, 0.3)', '0 0 40px rgba(239, 68, 68, 0.5)', '0 0 20px rgba(239, 68, 68, 0.3)'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🚨
          </motion.div>
          <div className="flex-1">
            <motion.h3
              className="text-red-400 font-bold mb-2 text-sm uppercase tracking-widest flex items-center gap-2"
              animate={{ textShadow: ['0 0 10px rgba(239, 68, 68, 0.3)', '0 0 20px rgba(239, 68, 68, 0.5)', '0 0 10px rgba(239, 68, 68, 0.3)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Critical Bottleneck
            </motion.h3>
            <p className="text-white text-lg md:text-xl font-medium">{report.biggest_killer}</p>
          </div>
        </div>
      </motion.div>

      {/* Dimensions Grid */}
      <div className="mb-20">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 relative inline-block left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          The 10 Dimensions
          <motion.div
            className="absolute -bottom-4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          />
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {report.dimensions.map((dim, i) => (
            <ScoreCard key={dim.id} score={dim} index={i} />
          ))}
        </div>
      </div>

      {/* Quick Wins */}
      <motion.div
        className="max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <QuickWins wins={report.quick_wins} />
      </motion.div>

      {/* Footer gradient */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none" />
    </div>
  );
}
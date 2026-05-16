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
          className="glass-glow rounded-xl inline-block mx-auto mb-6 px-4 py-3"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Sample Report</span>
          </div>
          <p className="text-[10px] text-zinc-500 mt-1">Your actual report will be bespoke to your landing page.</p>
        </motion.div>
      )}

      {/* Header section */}
      <motion.div
        className="glass-glow rounded-2xl p-4 sm:p-6 max-w-4xl mx-auto mb-10 relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Animated background glow */}
        <motion.div
          className="absolute -right-24 -top-24 w-60 h-60 bg-gradient-to-br from-emerald-500/15 to-transparent rounded-full blur-[100px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        
        <div className="relative z-10 text-center">
          <motion.h1
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Diagnostic Report
          </motion.h1>
          {url && (
            <motion.p
              className="font-mono text-[10px] sm:text-xs text-zinc-400 inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="w-1 h-1 rounded-full bg-emerald-500" />
              {url}
            </motion.p>
          )}
        </div>
      </motion.div>

      {/* Hero Score Section */}
      <motion.div
        className="glass-glow p-4 sm:p-6 md:p-8 max-w-4xl mx-auto mb-10 relative overflow-hidden rounded-2xl"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {/* Animated background glow */}
        <motion.div
          className="absolute -left-24 top-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-full blur-[100px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        
        <div className="relative z-10 grid sm:grid-cols-2 gap-6 items-center">
          <div className="flex justify-center sm:justify-end sm:pr-8 border-b sm:border-b-0 sm:border-r border-white/10 pb-4 sm:pb-0">
            <ScoreRing score={report.overall_score} />
          </div>
          
          <div className="text-center sm:text-left sm:pl-4">
            <motion.div
              className="flex items-center gap-2 mb-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400" />
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Bottom Line</span>
            </motion.div>
            <motion.p
              className="text-sm sm:text-base md:text-lg font-medium leading-relaxed text-white/90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {report.overall_summary}
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Biggest Killer Alert */}
      <motion.div
        className="max-w-4xl mx-auto mb-10 glass-glow rounded-2xl p-4 sm:p-5 md:p-6 border border-red-500/20"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        whileHover={{ scale: 1.01, borderColor: 'rgba(239, 68, 68, 0.4)' }}
      >
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
          <motion.div
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-red-500/20 to-red-500/5 border border-red-500/30 flex items-center justify-center text-xl sm:text-2xl flex-shrink-0"
            animate={{ boxShadow: ['0 0 20px rgba(239, 68, 68, 0.2)', '0 0 40px rgba(239, 68, 68, 0.4)', '0 0 20px rgba(239, 68, 68, 0.2)'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🚨
          </motion.div>
          <div className="flex-1">
            <motion.h3
              className="text-red-400 font-bold mb-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] flex items-center gap-2"
              animate={{ textShadow: ['0 0 10px rgba(239, 68, 68, 0.3)', '0 0 20px rgba(239, 68, 68, 0.5)', '0 0 10px rgba(239, 68, 68, 0.3)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Critical Bottleneck
            </motion.h3>
            <p className="text-white text-sm sm:text-base font-medium leading-relaxed">{report.biggest_killer}</p>
          </div>
        </div>
      </motion.div>

      {/* Dimensions Grid */}
      <div className="mb-12">
        <motion.h2
          className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-4 relative inline-block left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          The 10 Dimensions
          <motion.div
            className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          />
        </motion.h2>
        <motion.p
          className="text-zinc-500 text-xs text-center mb-8 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Each dimension scored 1-10 based on conversion potential
        </motion.p>
        
        <div className="grid sm:grid-cols-2 gap-4 md:gap-5 max-w-5xl mx-auto">
          {report.dimensions.map((dim, i) => (
            <ScoreCard key={dim.id} score={dim} index={i} />
          ))}
        </div>
      </div>

      {/* Quick Wins */}
      <motion.div
        className="max-w-3xl mx-auto mb-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <QuickWins wins={report.quick_wins} />
      </motion.div>

      {/* AI Disclaimer */}
      <motion.div
        className="max-w-3xl mx-auto mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="border border-[rgba(255,255,255,0.08)] rounded-xl p-4 sm:p-5 text-center">
          <p className="text-[10px] sm:text-xs uppercase tracking-widest text-zinc-500 leading-relaxed">
            This analysis is generated by AI and may not be 100% accurate. Please verify recommendations before implementing.
          </p>
        </div>
      </motion.div>

      {/* Footer gradient */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none" />
    </div>
  );
}
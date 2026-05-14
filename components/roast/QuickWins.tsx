'use client';

import { motion } from 'motion/react';
import { QuickWin } from '@/types/roast';
import { cn } from '@/lib/utils';

export function QuickWins({ wins }: { wins: QuickWin[] }) {
  if (!wins || wins.length === 0) return null;

  return (
    <motion.div
      className="glass-card p-6 md:p-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <motion.div
        className="flex items-center gap-3 mb-6"
        initial={{ x: -20, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <motion.div
          className="w-10 h-10 rounded-xl glass flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <span className="text-2xl">⚡</span>
        </motion.div>
        <h3 className="text-2xl font-bold text-white">3 Quick Wins</h3>
      </motion.div>

      <motion.p
        className="text-zinc-400 text-sm mb-6 pb-6 border-b border-[rgba(255,255,255,0.1)]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        Make these changes today before you run any more traffic.
      </motion.p>

      {/* Wins list */}
      <div className="space-y-4">
        {wins.sort((a, b) => a.rank - b.rank).map((win, i) => (
          <motion.div
            key={i}
            className="group relative p-4 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)] transition-all duration-300 cursor-default"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + i * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
          >
            {/* Hover glow effect */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-emerald-500/5 to-transparent" />
            
            <div className="relative z-10 flex gap-4 items-start">
              <div className="flex flex-col items-center gap-1 mt-0.5">
                <motion.span
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-sm font-bold text-emerald-400 border border-emerald-500/20"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(16, 185, 129, 0.3)' }}
                >
                  {win.rank}
                </motion.span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-white/90 font-medium mb-3">{win.fix}</p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-500">Impact:</span>
                  <motion.span
                    className={cn(
                      "text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-lg border",
                      {
                        'bg-red-500/10 text-red-400 border-red-500/20': win.impact === 'high',
                        'bg-amber-500/10 text-amber-400 border-amber-500/20': win.impact === 'medium',
                        'bg-zinc-800/50 text-zinc-400 border-zinc-700/50': win.impact === 'low'
                      }
                    )}
                    whileHover={{ scale: 1.05 }}
                  >
                    {win.impact}
                  </motion.span>
                </div>
              </div>
              
              {/* Arrow indicator on hover */}
              <motion.div
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ x: -10 }}
                whileHover={{ x: 0 }}
              >
                <span className="text-emerald-400">→</span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
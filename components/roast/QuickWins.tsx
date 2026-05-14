'use client';

import { motion } from 'motion/react';
import { QuickWin } from '@/types/roast';
import { cn } from '@/lib/utils';

export function QuickWins({ wins }: { wins: QuickWin[] }) {
  if (!wins || wins.length === 0) return null;

  return (
    <motion.div
      className="glass-glow-intense rounded-2xl p-4 sm:p-5 md:p-6 relative overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated background glow */}
      <motion.div
        className="absolute -left-24 -bottom-24 w-60 h-60 bg-gradient-to-br from-amber-500/15 to-transparent rounded-full blur-[100px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Header */}
      <motion.div
        className="flex items-center gap-2 sm:gap-3 mb-4"
        initial={{ x: -20, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <motion.div
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-500/5 border border-amber-500/30 flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <span className="text-lg sm:text-xl">⚡</span>
        </motion.div>
        <h3 className="text-base sm:text-lg md:text-xl font-bold text-white">3 Quick Wins</h3>
      </motion.div>

      <motion.p
        className="text-zinc-400 text-xs mb-4 pb-4 border-b border-white/10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        Make these changes today before you run any more traffic.
      </motion.p>

      {/* Wins list */}
      <div className="space-y-3">
        {wins.sort((a, b) => a.rank - b.rank).map((win, i) => (
          <motion.div
            key={i}
            className="group relative p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 cursor-default"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + i * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
          >
            {/* Hover glow effect */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-emerald-500/5 to-transparent" />
            
            <div className="relative z-10 flex gap-3 sm:gap-4 items-start">
              <div className="flex flex-col items-center gap-1 mt-0.5">
                <motion.span
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg glass flex items-center justify-center text-xs sm:text-sm font-bold text-emerald-400 border border-emerald-500/20"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 15px rgba(16, 185, 129, 0.3)' }}
                >
                  {win.rank}
                </motion.span>
              </div>
              <div className="flex-1">
                <p className="text-xs sm:text-sm text-white/90 font-medium mb-2">{win.fix}</p>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-[10px] sm:text-xs text-zinc-500">Impact:</span>
                  <motion.span
                    className={cn(
                      "text-[9px] sm:text-[10px] uppercase tracking-wider font-bold px-2 sm:px-3 py-1 rounded-lg border",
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
                <span className="text-emerald-400 text-sm">→</span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
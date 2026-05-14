'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

export function SamplePreview() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-[#0A0A0A]">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-emerald-500/10 to-transparent blur-[150px]" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4 text-white">
            Data Extraction
          </h2>
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-zinc-500">
            Clinical breakdown of your structural psychology.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Report Card */}
          <motion.div 
            className="glass-card-strong rounded-3xl p-6 sm:p-8 md:p-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Score Ring */}
            <div className="flex items-center gap-6 sm:gap-8 mb-8 pb-8 border-b border-white/5">
              <motion.div 
                className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
              >
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="42" 
                    fill="none" 
                    stroke="rgba(255,255,255,0.1)" 
                    strokeWidth="6" 
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="6"
                    strokeDasharray="264"
                    initial={{ strokeDashoffset: 264 }}
                    whileInView={{ strokeDashoffset: 125 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.6, ease: 'easeOut' }}
                    strokeLinecap="round"
                  />
                </svg>
                <motion.div 
                  className="absolute inset-0 flex flex-col items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                >
                  <span className="text-3xl sm:text-4xl font-bold text-white">5.6</span>
                  <span className="text-[9px] text-zinc-500 uppercase tracking-wider">Score</span>
                </motion.div>
              </motion.div>
              <div>
                <motion.h3 
                  className="text-lg sm:text-xl md:text-2xl font-bold uppercase text-white mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  Structural Integrity Compromised
                </motion.h3>
                <motion.p 
                  className="text-xs sm:text-sm text-zinc-500 uppercase tracking-wider"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                >
                  Your value proposition is hidden.
                </motion.p>
              </div>
            </div>

            {/* Score Items */}
            <div className="space-y-4">
              {[
                { name: 'Headline Clarity', score: 4.0, color: 'from-red-500 to-orange-500' },
                { name: 'CTA Strength', score: 8.0, color: 'from-emerald-500 to-teal-500' },
              ].map((item, i) => (
                <motion.div 
                  key={item.name} 
                  className="bg-white/5 rounded-2xl p-4 sm:p-5 group hover:bg-white/[0.08] transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest font-bold text-white">
                      {item.name}
                    </span>
                    <motion.span 
                      className={`text-sm sm:text-base font-mono font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.9 + i * 0.1, type: 'spring' }}
                    >
                      {item.score}/10
                    </motion.span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                      initial={{ width: '0%' }}
                      whileInView={{ width: `${item.score * 10}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 1 + i * 0.1, ease: 'easeOut' }}
                    >
                      <div className="w-full h-full relative overflow-hidden">
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 1.5 + i * 0.1 }}
                        />
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div 
            className="text-center mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/sample"
              className="inline-flex items-center gap-3 px-8 py-4 glass-button text-white font-bold uppercase tracking-widest text-sm rounded-full group"
            >
              View Interactive Mode
              <motion.span
                className="inline-block"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
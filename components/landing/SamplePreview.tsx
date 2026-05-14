'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

export function SamplePreview() {
  return (
    <section className="py-16 sm:py-20 relative overflow-hidden bg-[#0A0A0A]">
      {/* Background Effects - Simplified */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] sm:w-[600px] h-[300px] sm:h-[400px] bg-gradient-to-b from-emerald-500/10 to-transparent blur-[100px]" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-3 text-white">
            Data Extraction
          </h2>
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-zinc-500">
            Clinical breakdown of your structural psychology.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Report Card */}
          <motion.div 
            className="glass-glow rounded-2xl sm:rounded-3xl p-5 sm:p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Score Ring */}
            <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-white/5">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#10b981" strokeWidth="5" strokeDasharray="264" strokeDashoffset="125" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl sm:text-3xl font-bold text-white">5.6</span>
                  <span className="text-[8px] sm:text-[9px] text-zinc-500 uppercase tracking-wider">Score</span>
                </div>
              </div>
              <div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold uppercase text-white mb-1">
                  Structural Integrity Compromised
                </h3>
                <p className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-wider">
                  Your value proposition is hidden.
                </p>
              </div>
            </div>

            {/* Score Items */}
            <div className="space-y-3 sm:space-y-4">
              {[
                { name: 'Headline Clarity', score: 4.0, color: 'from-red-500 to-orange-500' },
                { name: 'CTA Strength', score: 8.0, color: 'from-emerald-500 to-teal-500' },
              ].map((item, i) => (
                <motion.div 
                  key={item.name} 
                  className="bg-white/5 rounded-xl sm:rounded-2xl p-3 sm:p-4"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <div className="flex justify-between items-center mb-2 sm:mb-3">
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest font-bold text-white">
                      {item.name}
                    </span>
                    <span className={`text-sm sm:text-base font-mono font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                      {item.score}/10
                    </span>
                  </div>
                  <div className="w-full h-1.5 sm:h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                      style={{ width: `${item.score * 10}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div 
            className="text-center mt-6 sm:mt-8"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/sample"
              className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-white text-black font-bold uppercase tracking-widest text-xs sm:text-sm rounded-full"
            >
              View Interactive Mode
              <span>→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
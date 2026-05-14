'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export function SamplePreview() {
  return (
    <section className="py-16 md:py-24 overflow-hidden relative">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-emerald-500/15 to-transparent blur-[100px]"
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-purple-500/10 to-transparent blur-[80px]"
          animate={{ x: [0, -25, 0], y: [0, 30, 0], scale: [1, 0.9, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full hidden md:block"
            initial={{ x: `${15 + i * 14}%`, y: `${25 + (i % 3) * 20}%` }}
            animate={{ y: [`${25 + (i % 3) * 20}%`, `${20 + ((i + 1) % 4) * 18}%`] }}
            transition={{ duration: 10 + i * 1.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center md:text-left mb-12 md:mb-16 relative z-10 border-b border-[rgba(255,255,255,0.06)] pb-6 md:pb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tighter mb-3 text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Data Extraction
          </motion.h2>
          <motion.p
            className="text-[10px] sm:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] text-zinc-500"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            Clinical breakdown of your structural psychology.
          </motion.p>
        </motion.div>

        {/* Main Container - Responsive Width */}
        <motion.div
          className="max-w-[1600px] mx-auto relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {/* Glass Card Container */}
          <motion.div
            className="w-full rounded-2xl sm:rounded-[24px] md:rounded-[28px] overflow-hidden relative"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.04) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.12)',
            }}
            whileHover={{ scale: 1.005 }}
            transition={{ duration: 0.4 }}
          >
            {/* Top highlight */}
            <div className="absolute top-0 left-[5%] right-[5%] h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

            {/* Content */}
            <div className="relative z-10 p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12">
              {/* Score + Summary Row - Responsive */}
              <div className="flex flex-col items-center md:flex-row md:items-start gap-6 md:gap-8 mb-8 md:mb-12 pb-8 md:pb-12 border-b border-[rgba(255,255,255,0.06)]">
                {/* Score Ring - Responsive Size */}
                <motion.div
                  className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 flex-shrink-0"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {/* Outer glow */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'radial-gradient(circle, transparent 35%, rgba(16,185,129,0.12) 70%, transparent 100%)' }}
                    animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />

                  {/* Glass bg */}
                  <div
                    className="absolute inset-1 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.12)',
                    }}
                  />

                  <svg className="w-full h-full transform -rotate-90 relative z-10" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="url(#ringGrad)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray="251"
                      initial={{ strokeDashoffset: 251 }}
                      whileInView={{ strokeDashoffset: 110 }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: 'easeOut', delay: 0.4 }}
                      style={{ filter: 'drop-shadow(0 0 10px rgba(16,185,129,0.4))' }}
                    />
                    <defs>
                      <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#34d399" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                    <motion.span
                      className="text-3xl sm:text-4xl font-bold text-white tracking-tighter"
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
                    >
                      5.6
                    </motion.span>
                    <span className="text-[9px] sm:text-[10px] text-zinc-500 uppercase font-bold tracking-widest mt-0.5">Score</span>
                  </div>
                </motion.div>

                {/* Summary Text */}
                <div className="text-center md:text-left flex-1">
                  <motion.h3
                    className="text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight mb-2 md:mb-3 text-white"
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                  >
                    Structural Integrity Compromised
                  </motion.h3>
                  <motion.p
                    className="text-[10px] sm:text-xs text-zinc-400 uppercase tracking-widest leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                  >
                    Your value proposition is hidden behind technical jargon.
                  </motion.p>
                </div>
              </div>

              {/* Score Items - Responsive */}
              <div className="space-y-3 sm:space-y-4 relative">
                {[
                  { name: 'Headline Clarity', score: 4.0, highlight: false },
                  { name: 'CTA Strength', score: 8.0, highlight: true },
                ].map((item, i) => (
                  <motion.div
                    key={item.name}
                    className="group p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl relative overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + i * 0.15 }}
                    whileHover={{ scale: 1.01, borderColor: 'rgba(255,255,255,0.12)' }}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                      style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.06) 0%, transparent 50%)' }}
                    />

                    <div className="relative z-10">
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-3 sm:mb-4">
                        <span className="text-[10px] sm:text-xs uppercase tracking-widest font-bold text-white">{item.name}</span>
                        <motion.span
                          className={`font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg ${item.highlight ? 'bg-emerald-500/15 border border-emerald-500/25 text-emerald-400' : 'bg-white/5 border border-white/10 text-white/70'}`}
                          whileHover={{ scale: 1.05 }}
                        >
                          {item.score}/10
                        </motion.span>
                      </div>

                      <div className="w-full h-1 sm:h-1.5 bg-white/5 rounded-full mb-3 sm:mb-4 overflow-hidden relative">
                        <motion.div
                          className={`h-full rounded-full ${item.highlight ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' : 'bg-gradient-to-r from-white/50 to-white/30'}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(item.score / 10) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 1 + i * 0.15 }}
                          style={{ boxShadow: `0 0 15px ${item.highlight ? 'rgba(16,185,129,0.35)' : 'rgba(255,255,255,0.15)'}` }}
                        >
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                          />
                        </motion.div>
                      </div>

                      <p className="text-[9px] sm:text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest leading-relaxed">
                        {i === 0 ? '"Next-gen scalable synergy" provides no structural value.' : 'Primary node is highly visible and definitive.'}
                      </p>
                    </div>
                  </motion.div>
                ))}

                {/* Gradient fade at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 bg-gradient-to-t from-[#0A0A0A]/80 to-transparent pointer-events-none rounded-b-2xl" />
              </div>
            </div>
          </motion.div>

          {/* CTA Button - Below card, responsive size */}
          <motion.div
            className="mt-6 sm:mt-8 flex justify-center"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2 }}
          >
            <Link href="/sample" className="block">
              <motion.div
                className="relative group"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Pulsing glow */}
                <motion.div
                  className="absolute -inset-3 sm:-inset-4 rounded-full bg-gradient-to-r from-emerald-500/25 via-transparent to-emerald-500/15 blur-[20px] sm:blur-[25px]"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                {/* Button */}
                <div
                  className="relative px-5 py-2.5 sm:px-7 sm:py-3 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.88) 100%)',
                    boxShadow: '0 4px 20px rgba(255,255,255,0.25), inset 0 1px 0 rgba(255,255,255,0.7)',
                  }}
                >
                  {/* Hover effect */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-full"
                    style={{ background: 'linear-gradient(135deg, transparent 0%, rgba(16,185,129,0.08) 50%, transparent 100%)' }}
                    transition={{ duration: 0.4 }}
                  />

                  <div className="relative z-10 flex items-center gap-2 sm:gap-2.5">
                    <motion.div animate={{ rotate: [0, 12, 0] }} transition={{ duration: 0.4, repeat: Infinity, repeatDelay: 3 }}>
                      <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black" />
                    </motion.div>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-black">
                      View Interactive Mode
                    </span>
                    <motion.div animate={{ x: [0, 4, 0] }} transition={{ duration: 0.4, repeat: Infinity, repeatDelay: 2 }}>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
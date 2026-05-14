'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { useRef } from 'react';

const testimonials = [
  {
    quote: "The roast hurt my feelings, but my signups increased by 40% after applying fixes to my hero section.",
    name: "Alex M.",
    role: "SaaS Founder"
  },
  {
    quote: "The audit pointed out that I literally had zero trust signals. So obvious in hindsight.",
    name: "Sarah K.",
    role: "Creator"
  },
  {
    quote: "Best $5 I've spent on my agency. Fixed 6 major issues within an hour.",
    name: "David R.",
    role: "Agency Owner"
  }
];

const barData = [
  { score: '1-3', height: 15, color: 'red', count: 140, percentage: '14%', description: 'Needs complete overhaul.' },
  { score: '4-5', height: 40, color: 'orange', count: 270, percentage: '27%', description: 'Major conversion barriers.' },
  { score: '6-7', height: 70, color: 'amber', count: 410, percentage: '41%', description: 'Moderate performance.' },
  { score: '8-9', height: 100, color: 'green', count: 150, percentage: '15%', description: 'Strong performance.' },
  { score: '10', height: 60, color: 'bright-green', count: 30, percentage: '3%', description: 'Near-perfect.' },
];

export function SocialProof() {
  const [selectedBar, setSelectedBar] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden bg-[#0A0A0A]">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-emerald-500/8 to-transparent rounded-full blur-[150px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-amber-500/5 to-transparent rounded-full blur-[120px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
            Hard pills to swallow
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            But necessary for growth.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto mb-12 sm:mb-16">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              className="glass-card rounded-2xl p-5 sm:p-6 cursor-pointer group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-5">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <motion.div 
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-sm font-bold text-emerald-400"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {testimonial.name[0]}
                </motion.div>
                <div>
                  <p className="text-sm font-bold text-white">{testimonial.name}</p>
                  <p className="text-xs text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart Container */}
        <motion.div
          className="w-full max-w-lg sm:max-w-xl md:max-w-2xl mx-auto glass-card-strong rounded-3xl p-6 sm:p-8 md:p-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {/* Title */}
          <motion.h4 
            className="text-lg sm:text-xl md:text-2xl font-bold mb-8 text-white text-center"
            key={selectedBar === null ? 'title-default' : `title-${selectedBar}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {selectedBar === null ? 'Score Distribution' : `Score ${barData[selectedBar].score}`}
          </motion.h4>

          {/* Chart Bars */}
          <div className="flex items-end justify-center gap-2 sm:gap-3 h-24 sm:h-32 md:h-40 mb-4">
            {barData.map((bar, i) => (
              <motion.div
                key={bar.score}
                className={`
                  flex-1 max-w-[40px] sm:max-w-[50px] md:max-w-[60px] rounded-xl cursor-pointer relative overflow-hidden
                  ${bar.color === 'red' ? 'bg-gradient-to-t from-red-500/80 to-red-500/40' : ''}
                  ${bar.color === 'orange' ? 'bg-gradient-to-t from-orange-500/80 to-orange-500/40' : ''}
                  ${bar.color === 'amber' ? 'bg-gradient-to-t from-amber-500/80 to-amber-500/40' : ''}
                  ${bar.color === 'green' ? 'bg-gradient-to-t from-green-500/80 to-green-500/40' : ''}
                  ${bar.color === 'bright-green' ? 'bg-gradient-to-t from-emerald-500/80 to-emerald-500/40' : ''}
                  ${selectedBar === i ? 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-[#111114]' : ''}
                `}
                initial={{ height: 0 }}
                whileInView={{ height: `${bar.height}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: 'easeOut' }}
                whileHover={{ scaleY: 1.05 }}
                onClick={() => setSelectedBar(selectedBar === i ? null : i)}
              >
                {/* Shimmer Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent"
                  animate={{ y: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                />
              </motion.div>
            ))}
          </div>

          {/* X-axis labels */}
          <div className="flex justify-center gap-2 sm:gap-3 mb-6">
            {barData.map((bar) => (
              <span 
                key={bar.score} 
                className={`w-[40px] sm:w-[50px] md:w-[60px] text-center text-[10px] sm:text-xs font-mono ${
                  selectedBar === barData.indexOf(bar) ? 'text-emerald-400 font-bold' : 'text-zinc-500'
                }`}
              >
                {bar.score}
              </span>
            ))}
          </div>

          {/* Detail Card */}
          <AnimatePresence mode="wait">
            {selectedBar !== null && (
              <motion.div
                className="glass rounded-2xl p-4 sm:p-5 mb-6"
                initial={{ opacity: 0, y: 15, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -15, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <motion.div 
                      className={`w-3 h-3 rounded-full ${
                        selectedBar < 2 ? 'bg-red-500' : 
                        selectedBar === 2 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="text-sm sm:text-base font-bold text-white">Score {barData[selectedBar].score}</span>
                    <span className="text-sm sm:text-base font-bold text-emerald-400">{barData[selectedBar].percentage}</span>
                  </div>
                  <motion.button
                    onClick={() => setSelectedBar(null)}
                    className="w-8 h-8 rounded-full glass flex items-center justify-center text-xs text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    ✕
                  </motion.button>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 mb-4">{barData[selectedBar].description}</p>
                <div className="flex gap-6 sm:gap-8">
                  <div className="text-center">
                    <span className="text-lg sm:text-xl font-bold text-white">{barData[selectedBar].count}</span>
                    <span className="block text-[9px] sm:text-[10px] text-zinc-500 uppercase tracking-wider">Roasts</span>
                  </div>
                  <div className="text-center">
                    <span className="text-lg sm:text-xl font-bold text-white">{barData[selectedBar].percentage}</span>
                    <span className="block text-[9px] sm:text-[10px] text-zinc-500 uppercase tracking-wider">Of Total</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <p className="text-zinc-500 text-xs sm:text-sm text-center mb-6">
            Most pages score between 4 and 7.
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-6 sm:gap-10 pt-6 border-t border-white/5">
            {[
              { value: '68%', label: '4-7', idx: [1, 2] },
              { value: '18%', label: '8-10', idx: [3, 4] },
              { value: '14%', label: '1-3', idx: [0] },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="text-center cursor-pointer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const firstIdx = stat.idx[0];
                  setSelectedBar(selectedBar === firstIdx ? null : firstIdx);
                }}
              >
                <span className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{stat.value}</span>
                <span className="block text-[9px] sm:text-[10px] text-zinc-500 uppercase tracking-wider mt-1">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
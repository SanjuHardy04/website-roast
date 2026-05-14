'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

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

  return (
    <section className="py-12 md:py-20 relative overflow-hidden bg-[#0A0A0A]">
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-white">
            Hard pills to swallow
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm">
            But necessary for growth.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto mb-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl p-4 cursor-pointer active:scale-[0.98] transition-transform"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              whileTap={{ scale: 0.98 }}
            >
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-3">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-xs font-bold text-emerald-400">
                  {testimonial.name[0]}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{testimonial.name}</p>
                  <p className="text-[10px] text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart Container */}
        <motion.div
          className="w-full max-w-md sm:max-w-lg md:max-w-xl mx-auto bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-xl p-4 sm:p-5 md:p-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          {/* Title */}
          <h4 className="text-sm sm:text-base md:text-lg font-bold mb-4 text-white text-center">
            {selectedBar === null ? 'Score Distribution' : `Score ${barData[selectedBar].score}`}
          </h4>

          {/* Chart Bars */}
          <div className="flex items-end justify-center gap-1 sm:gap-1.5 h-20 sm:h-24 md:h-32 mb-2">
            {barData.map((bar, i) => (
              <motion.div
                key={bar.score}
                className={`
                  flex-1 max-w-[32px] sm:max-w-[40px] md:max-w-[48px] rounded-sm cursor-pointer
                  ${bar.color === 'red' ? 'bg-red-500/70' : ''}
                  ${bar.color === 'orange' ? 'bg-orange-500/70' : ''}
                  ${bar.color === 'amber' ? 'bg-amber-500/70' : ''}
                  ${bar.color === 'green' ? 'bg-green-500/70' : ''}
                  ${bar.color === 'bright-green' ? 'bg-emerald-500/70' : ''}
                  ${selectedBar === i ? 'ring-2 ring-emerald-400' : ''}
                `}
                initial={{ height: 0 }}
                whileInView={{ height: `${bar.height}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                whileTap={{ scaleY: 1.05 }}
                onClick={() => setSelectedBar(selectedBar === i ? null : i)}
              >
                <span className={`hidden sm:block absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] ${selectedBar === i ? 'text-emerald-400 font-bold' : 'text-zinc-500'}`}>
                  {bar.score}
                </span>
              </motion.div>
            ))}
          </div>

          {/* X-axis labels */}
          <div className="flex justify-center gap-1 sm:gap-1.5 mb-3">
            {barData.map((bar) => (
              <span key={bar.score} className="w-[32px] sm:w-[40px] md:w-[48px] text-center text-[9px] sm:text-[10px] text-zinc-600">
                {bar.score}
              </span>
            ))}
          </div>

          {/* Detail Card */}
          <AnimatePresence>
            {selectedBar !== null && (
              <motion.div
                className="mt-2 p-3 bg-white/5 rounded-lg border border-white/10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${selectedBar < 2 ? 'bg-red-500' : selectedBar === 2 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                    <span className="text-xs sm:text-sm font-bold text-white">Score {barData[selectedBar].score}</span>
                    <span className="text-xs sm:text-sm font-bold text-emerald-400">{barData[selectedBar].percentage}</span>
                  </div>
                  <button
                    onClick={() => setSelectedBar(null)}
                    className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-zinc-400 active:bg-white/20 active:scale-95 transition-all"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-[10px] sm:text-xs text-zinc-400 mb-1">{barData[selectedBar].description}</p>
                <div className="flex gap-3">
                  <div className="text-center">
                    <span className="text-xs sm:text-sm font-bold text-white">{barData[selectedBar].count}</span>
                    <span className="block text-[8px] sm:text-[9px] text-zinc-500 uppercase">Roasts</span>
                  </div>
                  <div className="text-center">
                    <span className="text-xs sm:text-sm font-bold text-white">{barData[selectedBar].percentage}</span>
                    <span className="block text-[8px] sm:text-[9px] text-zinc-500 uppercase">Of Total</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <p className="text-zinc-500 text-[10px] sm:text-xs text-center mt-3">
            Most pages score between 4 and 7.
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-3 sm:gap-5 mt-3 pt-3 border-t border-white/5">
            {[
              { value: '68%', label: '4-7' },
              { value: '18%', label: '8-10' },
              { value: '14%', label: '1-3' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="text-center cursor-pointer"
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const idx = stat.label === '4-7' ? 1 : stat.label === '8-10' ? 3 : 0;
                  setSelectedBar(selectedBar === idx ? null : idx);
                }}
              >
                <span className="text-sm sm:text-base md:text-lg font-bold text-white">{stat.value}</span>
                <span className="block text-[8px] sm:text-[9px] text-zinc-500 uppercase">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
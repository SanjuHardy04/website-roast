'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const testimonials = [
  {
    quote: "The roast hurt my feelings, but my signups increased by 40% two days after I applied the suggested fixes to my hero section.",
    name: "Alex M.",
    role: "SaaS Founder"
  },
  {
    quote: "I was wondering why no one was buying my course. The audit pointed out that I literally had zero trust signals. So obvious in hindsight.",
    name: "Sarah K.",
    role: "Creator"
  },
  {
    quote: "Best $5 I've spent on my agency. Treated it like a checklist, fixed 6 major issues within an hour.",
    name: "David R.",
    role: "Agency Owner"
  }
];

const barData = [
  { score: '1-3', height: 15, color: 'red', count: 140, percentage: '14%', description: 'Critical issues. Needs complete overhaul.' },
  { score: '4-5', height: 40, color: 'orange', count: 270, percentage: '27%', description: 'Major conversion barriers.' },
  { score: '6-7', height: 70, color: 'amber', count: 410, percentage: '41%', description: 'Moderate performance.' },
  { score: '8-9', height: 100, color: 'green', count: 150, percentage: '15%', description: 'Strong performance.' },
  { score: '10', height: 60, color: 'bright-green', count: 30, percentage: '3%', description: 'Excellent. Near-perfect.' },
];

export function SocialProof() {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [selectedBar, setSelectedBar] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/50 to-[#0A0A0A]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header - Simplified */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 md:mb-4 text-white">
            Hard pills to swallow
          </h2>
          <p className="text-zinc-400 text-sm md:text-base">
            But necessary for growth.
          </p>
        </div>

        {/* Testimonials - Simplified on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 max-w-5xl mx-auto mb-8 md:mb-12">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="glass-card p-4 md:p-6 flex flex-col justify-between"
            >
              <p className="text-sm md:text-base text-zinc-300 leading-relaxed mb-4 italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3 border-t border-[rgba(255,255,255,0.1)] pt-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-sm font-bold text-emerald-400">
                  {testimonial.name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{testimonial.name}</p>
                  <p className="text-xs text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Chart - Mobile Optimized */}
        <div className="w-full max-w-lg mx-auto glass-card p-4 sm:p-5 md:p-6 text-center relative">
          {/* Title */}
          <h4 className="text-base sm:text-lg md:text-xl font-bold mb-4 md:mb-6 text-white">
            {selectedBar === null ? 'Score Distribution' : `Score ${barData[selectedBar].score}`}
          </h4>

          {/* Chart Bars - Responsive */}
          <div className="flex items-end justify-center gap-1.5 sm:gap-2 h-24 sm:h-28 md:h-36 mb-3 sm:mb-4 relative">
            {barData.map((bar, i) => (
              <div
                key={bar.score}
                className={`
                  flex-1 max-w-[40px] sm:max-w-[50px] md:max-w-[60px] rounded-t-lg relative cursor-pointer
                  ${bar.color === 'red' ? 'bg-red-500/80' : ''}
                  ${bar.color === 'orange' ? 'bg-orange-500/80' : ''}
                  ${bar.color === 'amber' ? 'bg-amber-500/80' : ''}
                  ${bar.color === 'green' ? 'bg-green-500/80' : ''}
                  ${bar.color === 'bright-green' ? 'bg-emerald-500/80' : ''}
                  ${selectedBar === i ? 'ring-2 ring-emerald-400 ring-offset-1 ring-offset-transparent' : ''}
                `}
                style={{ height: `${bar.height}%` }}
                onClick={() => setSelectedBar(selectedBar === i ? null : i)}
              >
                <span className={`absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] sm:text-[10px] ${selectedBar === i ? 'text-emerald-400 font-bold' : 'text-zinc-500'}`}>
                  {bar.score}
                </span>
              </div>
            ))}
          </div>

          {/* X-axis */}
          <div className="flex justify-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
            {barData.map((bar) => (
              <span key={bar.score} className="w-[40px] sm:w-[50px] md:w-[60px] text-center text-[9px] sm:text-[10px] text-zinc-600">
                {bar.score}
              </span>
            ))}
          </div>

          {/* Detail Card - Shows on selection */}
          <AnimatePresence>
            {selectedBar !== null && (
              <motion.div
                className="mt-3 p-3 sm:p-4 bg-white/5 rounded-xl border border-white/10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.15 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${selectedBar < 2 ? 'bg-red-500' : selectedBar === 2 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                    <span className="text-sm sm:text-base font-bold text-white">{barData[selectedBar].score}</span>
                    <span className="text-sm sm:text-base font-bold text-emerald-400">{barData[selectedBar].percentage}</span>
                  </div>
                  <button
                    onClick={() => setSelectedBar(null)}
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-zinc-400 active:bg-white/20 transition-colors"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 mb-2">{barData[selectedBar].description}</p>
                <div className="flex gap-4">
                  <div className="text-center">
                    <span className="text-sm sm:text-base font-bold text-white">{barData[selectedBar].count}</span>
                    <span className="block text-[9px] sm:text-[10px] text-zinc-500 uppercase">Roasts</span>
                  </div>
                  <div className="text-center">
                    <span className="text-sm sm:text-base font-bold text-white">{barData[selectedBar].percentage}</span>
                    <span className="block text-[9px] sm:text-[10px] text-zinc-500 uppercase">Of Total</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <p className="text-zinc-500 text-xs sm:text-sm mt-4">
            Most pages score between 4 and 7.
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-4 sm:gap-6 mt-4 pt-4 border-t border-white/5">
            {[
              { value: '68%', label: '4-7' },
              { value: '18%', label: '8-10' },
              { value: '14%', label: '1-3' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center cursor-pointer active:scale-95 transition-transform"
                onClick={() => {
                  const idx = stat.label === '4-7' ? 1 : stat.label === '8-10' ? 3 : 0;
                  setSelectedBar(selectedBar === idx ? null : idx);
                }}
              >
                <span className="text-base sm:text-lg md:text-xl font-bold text-white">{stat.value}</span>
                <span className="block text-[9px] sm:text-[10px] text-zinc-500 uppercase mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
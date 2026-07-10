'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { getCurrency, formatPriceLabel } from '@/lib/currency';

const testimonials = (currency: 'INR' | 'USD') => [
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
    quote: `Best ${formatPriceLabel(currency)} I've spent on my agency. Fixed 6 major issues within an hour.`,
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
  const [isMobile, setIsMobile] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('USD');

  useEffect(() => {
    setCurrency(getCurrency());
  }, []);

  const items = testimonials(currency);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section ref={ref} className="py-16 sm:py-20 relative overflow-hidden bg-[#0A0A0A]">
      {/* Simplified Background Glow */}
      {!isMobile && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-emerald-500/5 to-transparent rounded-full blur-[150px]" />
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-white tracking-tight">
            Hard pills to swallow
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            But necessary for growth.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-10 sm:mb-14">
          {items.map((testimonial, i) => (
            <motion.div
              key={i}
              className="glass-card rounded-xl p-4 sm:p-5 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileTap={{ scale: 0.98 }}
            >
              <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-xs font-bold text-emerald-400">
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
          className="w-full max-w-lg sm:max-w-xl md:max-w-2xl mx-auto glass-glow rounded-2xl sm:rounded-3xl p-5 sm:p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {/* Title */}
          <h4 
            className="text-base sm:text-lg md:text-xl font-bold mb-6 text-white text-center"
          >
            Score Distribution
          </h4>

          {/* Chart Bars - Simplified for mobile */}
          <div className="flex items-end justify-center gap-2 sm:gap-3 h-20 sm:h-28 md:h-36 mb-3">
            {barData.map((bar, i) => (
              <motion.div
                key={bar.score}
                className={`
                  flex-1 max-w-[36px] sm:max-w-[48px] md:max-w-[56px] rounded-lg cursor-pointer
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
                transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
                onClick={() => setSelectedBar(selectedBar === i ? null : i)}
                whileTap={{ scaleY: 1.05 }}
              />
            ))}
          </div>

          {/* X-axis labels */}
          <div className="flex justify-center gap-2 sm:gap-3 mb-4">
            {barData.map((bar) => (
              <span 
                key={bar.score} 
                className={`w-[36px] sm:w-[48px] md:w-[56px] text-center text-[9px] sm:text-[10px] font-mono text-zinc-500`}
              >
                {bar.score}
              </span>
            ))}
          </div>

          {/* Detail Card - Simplified */}
          <AnimatePresence mode="wait">
            {selectedBar !== null && (
              <motion.div
                className="bg-white/5 rounded-xl p-4 mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      selectedBar < 2 ? 'bg-red-500' : 
                      selectedBar === 2 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} />
                    <span className="text-xs font-bold text-white">Score {barData[selectedBar].score}</span>
                    <span className="text-xs font-bold text-emerald-400">{barData[selectedBar].percentage}</span>
                  </div>
                  <button
                    onClick={() => setSelectedBar(null)}
                    className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-zinc-400"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-[10px] text-zinc-400 mb-3">{barData[selectedBar].description}</p>
                <div className="flex gap-4">
                  <div className="text-center">
                    <span className="text-sm font-bold text-white">{barData[selectedBar].count}</span>
                    <span className="block text-[8px] text-zinc-500 uppercase">Roasts</span>
                  </div>
                  <div className="text-center">
                    <span className="text-sm font-bold text-white">{barData[selectedBar].percentage}</span>
                    <span className="block text-[8px] text-zinc-500 uppercase">Of Total</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <p className="text-zinc-500 text-[10px] sm:text-xs text-center mb-4">
            Most pages score between 4 and 7.
          </p>

          {/* Stats - Simplified */}
          <div className="flex justify-center gap-4 sm:gap-8 pt-4 border-t border-white/5">
            {[
              { value: '68%', label: '4-7', idx: [1, 2] },
              { value: '18%', label: '8-10', idx: [3, 4] },
              { value: '14%', label: '1-3', idx: [0] },
            ].map((stat) => (
              <button
                key={stat.label}
                className="text-center cursor-pointer"
                onClick={() => {
                  setSelectedBar(stat.idx[0]);
                }}
              >
                <span className="text-lg sm:text-xl md:text-2xl font-bold text-white">{stat.value}</span>
                <span className="block text-[8px] sm:text-[9px] text-zinc-500 uppercase tracking-wider mt-0.5">{stat.label}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
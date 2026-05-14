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
  { score: '1-3', height: 15, color: 'red', count: 140, percentage: '14%', description: 'Critical issues throughout. Needs complete overhaul.' },
  { score: '4-5', height: 40, color: 'orange', count: 270, percentage: '27%', description: 'Major conversion barriers. Significant work needed.' },
  { score: '6-7', height: 70, color: 'amber', count: 410, percentage: '41%', description: 'Moderate performance. Targeted improvements will help.' },
  { score: '8-9', height: 100, color: 'green', count: 150, percentage: '15%', description: 'Strong performance. Minor optimizations recommended.' },
  { score: '10', height: 60, color: 'bright-green', count: 30, percentage: '3%', description: 'Excellent. Near-perfect conversion machine.' },
];

export function SocialProof() {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [selectedBar, setSelectedBar] = useState<number | null>(null);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/50 to-[#0A0A0A]" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Hard pills to swallow
          </motion.h2>
          <motion.p
            className="text-zinc-400 text-base md:text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            But necessary for growth.
          </motion.p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-6xl mx-auto mb-12 md:mb-16">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              className="group glass-card p-6 md:p-8 flex flex-col justify-between relative overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <motion.div
                className="absolute top-4 right-4 text-5xl md:text-6xl text-emerald-500/10 font-serif"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.15 }}
              >
                "
              </motion.div>

              <p className="text-sm md:text-base text-zinc-300 leading-relaxed mb-6 italic relative z-10">
                "{testimonial.quote}"
              </p>

              <motion.div
                className="flex items-center gap-3 border-t border-[rgba(255,255,255,0.1)] pt-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.15 }}
              >
                <motion.div
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-sm font-bold text-emerald-400"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {testimonial.name[0]}
                </motion.div>
                <div>
                  <p className="text-sm font-bold text-white">{testimonial.name}</p>
                  <p className="text-xs text-zinc-500">{testimonial.role}</p>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-emerald-500/5 blur-[40px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </motion.div>
          ))}
        </div>

        {/* Interactive Score Distribution Chart */}
        <motion.div
          className="max-w-3xl lg:max-w-4xl mx-auto glass-card p-8 md:p-10 lg:p-12 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {/* Glow effect */}
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-emerald-500/10 blur-[80px] rounded-full"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Dynamic Title */}
          <AnimatePresence mode="wait">
            {selectedBar === null ? (
              <motion.h4
                key="title"
                className="text-lg md:text-xl lg:text-2xl font-bold mb-6 md:mb-8 text-white"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
              >
                Score Distribution (Last 1,000 Roasts)
              </motion.h4>
            ) : (
              <motion.div
                key="selected-title"
                className="mb-6"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className={`w-4 h-4 rounded-full ${selectedBar < 2 ? 'bg-red-500' : selectedBar === 2 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                  <span className="text-lg md:text-xl lg:text-2xl font-bold text-white">Score {barData[selectedBar].score}</span>
                  <span className="text-xl md:text-2xl font-bold text-emerald-400">{barData[selectedBar].percentage}</span>
                </div>
                <p className="text-xs text-zinc-500">Click another bar or ✕ to close</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Detail Card */}
          <AnimatePresence>
            {selectedBar !== null && (
              <motion.div
                className="mb-6 glass-card p-5 relative z-30"
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${selectedBar < 2 ? 'bg-red-500' : selectedBar === 2 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                    <span className="text-sm font-bold text-white">Score {barData[selectedBar].score}</span>
                    <span className="text-lg font-bold text-emerald-400">{barData[selectedBar].percentage}</span>
                  </div>
                  <button
                    onClick={() => setSelectedBar(null)}
                    className="text-xs text-zinc-500 hover:text-white transition-colors px-2 py-1 rounded hover:bg-white/10"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-sm text-zinc-400 mb-3">{barData[selectedBar].description}</p>
                <div className="flex gap-6">
                  <div className="text-center">
                    <span className="text-lg font-bold text-white">{barData[selectedBar].count}</span>
                    <span className="block text-[10px] text-zinc-500 uppercase">Roasts</span>
                  </div>
                  <div className="text-center">
                    <span className="text-lg font-bold text-white">{barData[selectedBar].percentage}</span>
                    <span className="block text-[10px] text-zinc-500 uppercase">Of Total</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tooltip Card */}
          <AnimatePresence>
            {hoveredBar !== null && selectedBar === null && (
              <motion.div
                className="absolute -top-28 left-1/2 -translate-x-1/2 z-40 glass-card p-4 min-w-[220px] pointer-events-none"
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${hoveredBar < 2 ? 'bg-red-500' : hoveredBar === 2 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                  <span className="text-xs font-bold text-white">Score {barData[hoveredBar].score}</span>
                </div>
                <div className="text-2xl font-bold text-emerald-400 mb-1">{barData[hoveredBar].percentage}</div>
                <div className="text-xs text-zinc-400">{barData[hoveredBar].count} roasts</div>
                <div className="text-[10px] text-zinc-500 mt-2 leading-relaxed">{barData[hoveredBar].description}</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Chart Bars */}
          <div className="flex items-end justify-center gap-3 md:gap-4 h-40 md:h-48 lg:h-56 mb-6 md:mb-8 relative z-10">
            {barData.map((bar, i) => (
              <motion.div
                key={bar.score}
                className={`
                  w-14 md:w-16 lg:w-20 rounded-t-lg border-t transition-all duration-500 relative cursor-pointer
                  ${bar.color === 'red' ? 'bg-gradient-to-t from-red-600 to-red-400 border-red-500/50' : ''}
                  ${bar.color === 'orange' ? 'bg-gradient-to-t from-orange-600 to-orange-400 border-orange-500/50' : ''}
                  ${bar.color === 'amber' ? 'bg-gradient-to-t from-amber-500 to-amber-300 border-amber-400/50' : ''}
                  ${bar.color === 'green' ? 'bg-gradient-to-t from-green-600 to-green-400 border-green-500/50' : ''}
                  ${bar.color === 'bright-green' ? 'bg-gradient-to-t from-emerald-500 to-emerald-300 border-emerald-400/50' : ''}
                `}
                initial={{ height: 0 }}
                whileInView={{ height: `${bar.height}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.8 }}
                onHoverStart={() => setHoveredBar(i)}
                onHoverEnd={() => setHoveredBar(null)}
                onClick={() => setSelectedBar(selectedBar === i ? null : i)}
                whileHover={{ scaleY: 1.05 }}
                animate={selectedBar === i ? { scaleY: 1.1, zIndex: 20 } : { scaleY: 1, zIndex: 1 }}
                style={{ transformOrigin: 'bottom' }}
              >
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-lg bg-gradient-to-r from-white/40 to-transparent" />
                <motion.span
                  className={`
                    absolute -top-5 md:-top-6 left-1/2 -translate-x-1/2 text-[10px] md:text-xs font-mono whitespace-nowrap transition-colors
                    ${selectedBar === i ? 'text-emerald-400 font-bold' : 'text-zinc-500'}
                  `}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1 + i * 0.1 }}
                >
                  {bar.score}
                </motion.span>
                <motion.span
                  className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] md:text-xs font-bold text-white/70"
                  animate={hoveredBar === i ? { opacity: 1 } : { opacity: 0 }}
                >
                  {bar.percentage}
                </motion.span>
                <motion.div
                  className="absolute inset-0 rounded-t-lg"
                  style={{
                    boxShadow: `0 0 30px ${bar.color === 'green' || bar.color === 'bright-green' ? 'rgba(34,197,94,0.5)' : bar.color === 'amber' ? 'rgba(245,158,11,0.5)' : 'rgba(239,68,68,0.5)'}`,
                  }}
                  animate={hoveredBar === i || selectedBar === i ? { opacity: 1 } : { opacity: 0 }}
                />
              </motion.div>
            ))}
          </div>

          {/* X-axis labels */}
          <div className="flex justify-center gap-3 md:gap-4 mb-4 -mt-2">
            {barData.map((bar) => (
              <span
                key={bar.score}
                className="w-14 md:w-16 lg:w-20 text-center text-[9px] md:text-[10px] text-zinc-600"
              >
                {bar.score}
              </span>
            ))}
          </div>

          {/* Footer text */}
          <motion.p
            className="text-zinc-500 text-sm md:text-base"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
          >
            Most pages score between 4 and 7. Perfection is rare.
          </motion.p>

          {/* Stats row */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 md:gap-8 mt-6 pt-6 border-t border-[rgba(255,255,255,0.08)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.7 }}
          >
            {[
              { value: '68%', label: 'Score 4-7' },
              { value: '18%', label: 'Score 8-10' },
              { value: '14%', label: 'Score 1-3' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="text-center cursor-pointer"
                whileHover={{ scale: 1.1 }}
                onClick={() => {
                  const idx = stat.label === 'Score 4-7' ? 1 : stat.label === 'Score 8-10' ? 3 : 0;
                  setSelectedBar(selectedBar === idx ? null : idx);
                }}
              >
                <span className="text-xl md:text-2xl font-bold text-white">{stat.value}</span>
                <span className="block text-[10px] md:text-xs text-zinc-500 uppercase tracking-wider mt-1">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Hint text */}
          <motion.p
            className="text-[10px] text-zinc-600 mt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 2 }}
          >
            Click bars or stats to explore details
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
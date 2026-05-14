'use client';

import { motion } from 'motion/react';

const steps = [
  {
    step: 1,
    emoji: '🔗',
    title: 'Paste your URL',
    description: 'Drop in your landing page URL or paste your copy directly. We extract all the visible text that your visitors actually read.',
    color: 'zinc',
    delay: 0,
  },
  {
    step: 2,
    emoji: '$',
    title: 'Pay once ($5)',
    description: 'No subscriptions, no forced accounts. Just a one-time secure payment. Indian users automatically see location-based pricing.',
    color: 'accent',
    delay: 0.1,
  },
  {
    step: 3,
    emoji: '📊',
    title: 'Get your audit',
    description: 'In 60 seconds, get a brutal, 10-point diagnostic report. See your exact conversion bottlenecks and how to fix them today.',
    color: 'green',
    delay: 0.2,
  },
];

const colorMap = {
  zinc: {
    bg: 'from-zinc-500/10 to-zinc-500/5',
    border: 'border-zinc-500/20',
    icon: 'bg-zinc-900 border-zinc-800',
    bar: 'from-zinc-600 to-zinc-500',
    num: 'text-zinc-400 border-zinc-500/20',
  },
  accent: {
    bg: 'from-emerald-500/10 to-emerald-500/5',
    border: 'border-emerald-500/30',
    icon: 'bg-emerald-950 border-emerald-900/50',
    bar: 'from-emerald-600 to-emerald-400',
    num: 'text-emerald-400 border-emerald-500/30',
  },
  green: {
    bg: 'from-green-500/10 to-green-500/5',
    border: 'border-green-500/30',
    icon: 'bg-green-950 border-green-900/50',
    bar: 'from-green-600 to-green-400',
    num: 'text-green-400 border-green-500/30',
  },
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/50 to-[#0A0A0A]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-10 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How it works
          </motion.h2>
          <motion.p
            className="text-zinc-400 text-sm md:text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Stop guessing why visitors aren't converting.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto">
          {steps.map((item, i) => {
            const colors = colorMap[item.color as keyof typeof colorMap];
            return (
              <motion.div
                key={item.step}
                className={`
                  group relative p-5 sm:p-6 md:p-8 rounded-2xl
                  bg-gradient-to-br ${colors.bg}
                  border ${colors.border}
                  glass-card
                  transition-all duration-500
                  hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_60px_rgba(16,185,129,0.1)]
                `}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Top colored bar */}
                <motion.div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colors.bar} rounded-t-2xl`}
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                />

                {/* Step number badge - positioned top right, below bar */}
                <div className={`
                  absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold
                  glass border ${colors.num}
                `}>
                  0{item.step}
                </div>

                {/* Icon - positioned top left */}
                <motion.div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-xl sm:text-2xl mb-5 ${colors.icon}`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {item.emoji}
                </motion.div>

                {/* Title */}
                <motion.h3
                  className="text-lg sm:text-xl font-bold mb-3 text-white pr-12"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  {item.title}
                </motion.h3>

                {/* Description */}
                <motion.p
                  className="text-zinc-400 text-sm leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  {item.description}
                </motion.p>

                {/* Hover glow */}
                <motion.div
                  className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${colors.bg} blur-[40px] opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
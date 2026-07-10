'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { getCurrency, formatPriceLabel } from '@/lib/currency';

const steps = (currency: 'INR' | 'USD') => [
  {
    step: 1,
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
    title: 'Paste your URL',
    description: 'Drop in your landing page URL or paste your copy directly. Takes 5 seconds.',
  },
  {
    step: 2,
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v12M6 12h12" />
      </svg>
    ),
    title: `Pay once (${formatPriceLabel(currency)})`,
    description: 'No subscriptions. One-time secure payment. Get results instantly.',
  },
  {
    step: 3,
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: 'Get your audit',
    description: 'In 60 seconds, get a brutal, 10-point diagnostic report with fixes.',
  },
];

export function HowItWorks() {
  const [currency, setCurrency] = useState<'INR' | 'USD'>('USD');

  useEffect(() => {
    setCurrency(getCurrency());
  }, []);

  const items = steps(currency);

  return (
    <section id="how-it-works" className="py-16 sm:py-20 relative overflow-hidden bg-[#0A0A0A]">
      {/* Background Glow - Simplified */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-white tracking-tight">
            How it works
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-md mx-auto">
            Stop guessing why visitors aren't converting.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {items.map((item, i) => (
            <motion.div
              key={item.step}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              {/* Step Number */}
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-10 h-10 sm:w-12 sm:h-12 glass rounded-lg sm:rounded-xl flex items-center justify-center">
                <span className="text-[10px] sm:text-xs font-mono text-emerald-400">0{item.step}</span>
              </div>

              {/* Icon */}
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 sm:mb-5">
                {item.icon}
              </div>

              {/* Content */}
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 text-white">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
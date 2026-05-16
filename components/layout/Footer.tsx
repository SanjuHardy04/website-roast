'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

const stats = [
  { value: 200, label: 'Founders', suffix: '+' },
  { value: 5.4, label: 'Avg Score', suffix: '' },
  { value: 3, label: 'Max Read Time', suffix: 'm' },
];

function AnimatedNumber({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (currentStep >= steps) {
        setDisplayValue(value);
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, value]);

  const isDecimal = value % 1 !== 0;
  return (
    <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tabular-nums">
      {isDecimal ? displayValue.toFixed(1) : Math.floor(displayValue)}{suffix}
    </span>
  );
}

export function Footer() {
  return (
    <footer className="w-full mt-auto pt-16 pb-10 bg-[#0A0A0A]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-10"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 md:gap-0">
          {/* Stats */}
          <div className="flex flex-wrap gap-8 md:gap-16 lg:gap-20">
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label} 
                className="flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <AnimatedNumber value={stat.value} suffix={stat.suffix} inView={true} />
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">{stat.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Links */}
          <motion.div 
            className="flex gap-6 md:gap-8 text-[10px] sm:text-xs uppercase tracking-widest"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/sample" className="text-zinc-500 hover:text-emerald-500 transition-colors">Sample</Link>
            <Link href="/privacy" className="text-zinc-500 hover:text-emerald-500 transition-colors">Privacy</Link>
            <Link href="/terms" className="text-zinc-500 hover:text-emerald-500 transition-colors">Terms</Link>
          </motion.div>
        </div>

        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-[9px] sm:text-[10px] text-zinc-600 tracking-widest mb-3">
            AI-generated analysis — results may vary. Always verify before implementing.
          </p>
          <span className="text-[10px] text-zinc-600 tracking-widest">©{new Date().getFullYear()} ROAST MY PAGE™</span>
        </motion.div>
      </div>
    </footer>
  );
}
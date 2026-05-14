'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

const stats = [
  { value: '200+', label: 'Founders', icon: '🚀' },
  { value: '5.4', label: 'Avg Score', icon: '📊' },
  { value: '3m', label: 'Max Read Time', icon: '⏱️' },
];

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
          <div className="flex flex-wrap gap-8 md:gap-16">
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label} 
                className="flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl md:text-3xl font-bold text-white">{stat.value}</span>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500">{stat.label}</span>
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
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-[10px] text-zinc-600 tracking-widest">©{new Date().getFullYear()} ROAST MY PAGE™</span>
        </motion.div>
      </div>
    </footer>
  );
}
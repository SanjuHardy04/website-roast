'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

const stats = [
  { value: '200+', label: 'Founders', delay: 0 },
  { value: '5.4', label: 'Avg Score', delay: 0.1 },
  { value: '3m', label: 'Max Read Time', delay: 0.2 },
];

export function Footer() {
  return (
    <footer className="w-full mt-auto pt-12 pb-12 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background glow */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-gradient-to-t from-emerald-500/5 to-transparent blur-[80px]"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 lg:px-12 relative z-10">
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.15)] to-transparent mb-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          {/* Stats */}
          <div className="flex flex-wrap gap-8 md:gap-16">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: stat.delay }}
              >
                <span className="text-2xl font-bold text-white">{stat.value}</span>
                <span className="text-[10px] uppercase tracking-widest opacity-40">{stat.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Links */}
          <motion.div
            className="text-left md:text-right flex flex-col items-start md:items-end gap-2 md:gap-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex gap-6 mb-2 md:mb-1">
              {[
                { href: '/sample', label: 'Sample' },
                { href: '/privacy', label: 'Privacy' },
                { href: '/terms', label: 'Terms' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[10px] uppercase tracking-widest text-zinc-400 hover:text-emerald-400 transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <span className="text-[10px] opacity-40">©{new Date().getFullYear()} ROAST MY PAGE</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
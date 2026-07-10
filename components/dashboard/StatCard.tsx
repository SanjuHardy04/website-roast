'use client';

import { motion } from 'motion/react';

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'emerald' | 'amber' | 'red' | 'blue' | 'purple';
}

const colorMap = {
  emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400',
  amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-400',
  red: 'from-red-500/20 to-red-500/5 border-red-500/30 text-red-400',
  blue: 'from-blue-500/20 to-blue-500/5 border-blue-500/30 text-blue-400',
  purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-400',
};

const trendIcon = {
  up: '↑',
  down: '↓',
  neutral: '→',
};

export function StatCard({ label, value, sublabel, icon, trend, color = 'emerald' }: StatCardProps) {
  return (
    <motion.div
      className={`glass-card rounded-2xl p-5 bg-gradient-to-br ${colorMap[color]}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white">{value}</p>
          {sublabel && (
            <p className="mt-1 text-xs text-zinc-500">{sublabel}</p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
            {icon}
          </div>
          {trend && (
            <span className={`text-xs ${
              trend === 'up' ? 'text-emerald-400' :
              trend === 'down' ? 'text-red-400' :
              'text-zinc-400'
            }`}>
              {trendIcon[trend]}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

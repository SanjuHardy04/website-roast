'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Flame, CreditCard, Mail, ArrowDown } from 'lucide-react';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('dashboard_token');
}

interface Stats {
  total_unique_ips: number;
  total_roasts: number;
  paying_users: number;
  email_delivered: number;
}

export function FunnelPanel() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    fetch('/api/dashboard/stats', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(d => { if (!d.error) setStats(d); });
  }, []);

  if (!stats) {
    return (
      <div className="glass-card rounded-2xl p-6 animate-pulse">
        <div className="h-4 w-32 bg-white/10 rounded mb-4" />
        <div className="h-48 bg-white/5 rounded" />
      </div>
    );
  }

  const steps = [
    { label: 'Visitors', value: stats.total_unique_ips, icon: Users, color: '#6366f1' },
    { label: 'Roasts', value: stats.total_roasts, icon: Flame, color: '#f59e0b' },
    { label: 'Payments', value: stats.paying_users, icon: CreditCard, color: '#10b981' },
    { label: 'Emails', value: stats.email_delivered, icon: Mail, color: '#06b6d4' },
  ];

  const maxVal = Math.max(...steps.map(s => s.value), 1);

  return (
    <motion.div
      className="glass-card rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
    >
      <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-4">Conversion Funnel</h3>
      <div className="space-y-3">
        {steps.map((step, i) => {
          const pct = maxVal > 0 ? (step.value / maxVal) * 100 : 0;
          const prevVal = i > 0 ? steps[i - 1].value : step.value;
          const drop = i > 0 && prevVal > 0 ? ((prevVal - step.value) / prevVal) * 100 : 0;
          const Icon = step.icon;

          return (
            <div key={step.label}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5" style={{ color: step.color }} />
                  <span className="text-[11px] uppercase tracking-wider text-zinc-400">{step.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">{step.value.toLocaleString()}</span>
                  {i > 0 && (
                    <span className="text-[10px] text-red-400">-{drop.toFixed(0)}%</span>
                  )}
                </div>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: step.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(pct, 4)}%` }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

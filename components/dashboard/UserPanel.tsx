'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Repeat, Target, Mail } from 'lucide-react';

interface UserData {
  total_unique_ips: number;
  this_month_ips: number;
  today_ips: number;
  paying_users: number;
  repeat_users: number;
  top_users: Array<{ ip: string; roast_count: number; total_spent: number }>;
  funnel: {
    roasts_completed: number;
    payments_made: number;
    reports_with_payment: number;
    emails_delivered: number;
  };
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('dashboard_token');
}

export function UserPanel() {
  const [data, setData] = useState<UserData | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    fetch('/api/dashboard/users', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(d => { if (!d.error) setData(d); });
  }, []);

  if (!data) {
    return (
      <div className="glass-card rounded-2xl p-6 animate-pulse">
        <div className="h-4 w-32 bg-white/10 rounded mb-4" />
        <div className="h-48 bg-white/5 rounded" />
      </div>
    );
  }

  const funnelSteps = [
    { label: 'Roasts Completed', value: data.funnel.roasts_completed, pct: 100 },
    { label: 'Payments Made', value: data.funnel.payments_made, pct: data.funnel.roasts_completed ? Math.round(data.funnel.payments_made / data.funnel.roasts_completed * 100) : 0 },
    { label: 'Reports w/ Payment', value: data.funnel.reports_with_payment, pct: data.funnel.payments_made ? Math.round(data.funnel.reports_with_payment / data.funnel.payments_made * 100) : 0 },
    { label: 'Emails Delivered', value: data.funnel.emails_delivered, pct: data.funnel.reports_with_payment ? Math.round(data.funnel.emails_delivered / data.funnel.reports_with_payment * 100) : 0 },
  ];

  return (
    <motion.div
      className="glass-card rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
    >
      <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-4">Users</h3>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="glass rounded-xl p-3">
          <Users className="w-3 h-3 text-blue-400 mb-1" />
          <p className="text-lg font-bold text-white">{data.total_unique_ips}</p>
          <p className="text-[9px] uppercase tracking-wider text-zinc-500">All Time</p>
        </div>
        <div className="glass rounded-xl p-3">
          <Repeat className="w-3 h-3 text-purple-400 mb-1" />
          <p className="text-lg font-bold text-white">{data.repeat_users}</p>
          <p className="text-[9px] uppercase tracking-wider text-zinc-500">Repeat Users</p>
        </div>
        <div className="glass rounded-xl p-3">
          <Target className="w-3 h-3 text-emerald-400 mb-1" />
          <p className="text-lg font-bold text-white">{data.this_month_ips}</p>
          <p className="text-[9px] uppercase tracking-wider text-zinc-500">This Month</p>
        </div>
        <div className="glass rounded-xl p-3">
          <Mail className="w-3 h-3 text-amber-400 mb-1" />
          <p className="text-lg font-bold text-white">{data.today_ips}</p>
          <p className="text-[9px] uppercase tracking-wider text-zinc-500">Today</p>
        </div>
      </div>

      <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-2">Conversion Funnel</h4>
      <div className="space-y-2">
        {funnelSteps.map((step, i) => (
          <div key={i}>
            <div className="flex justify-between text-xs mb-0.5">
              <span className="text-zinc-400">{step.label}</span>
              <span className="text-white font-medium">{step.value}</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${step.pct}%` }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

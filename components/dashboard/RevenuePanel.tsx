'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DailyRevenue {
  date: string;
  total: number;
  inr: number;
  usd: number;
  count: number;
}

interface ProviderSplit {
  provider: string;
  total: number;
  count: number;
}

interface RevenueData {
  daily: DailyRevenue[];
  by_provider: ProviderSplit[];
  monthly: number;
  failed_payments: { count: number; total_amount: number };
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('dashboard_token');
}

const COLORS = ['#10b981', '#6366f1', '#f59e0b', '#ef4444'];

export function RevenuePanel() {
  const [data, setData] = useState<RevenueData | null>(null);
  const [tab, setTab] = useState<'chart' | 'providers'>('chart');

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    fetch('/api/dashboard/revenue', {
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

  return (
    <motion.div
      className="glass-card rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-white">Revenue</h3>
        <div className="flex gap-1">
          <button
            onClick={() => setTab('chart')}
            className={`px-3 py-1 text-[10px] uppercase tracking-wider rounded-lg transition-colors ${
              tab === 'chart' ? 'bg-emerald-500/20 text-emerald-400' : 'text-zinc-500 hover:text-white'
            }`}
          >
            Trend
          </button>
          <button
            onClick={() => setTab('providers')}
            className={`px-3 py-1 text-[10px] uppercase tracking-wider rounded-lg transition-colors ${
              tab === 'providers' ? 'bg-emerald-500/20 text-emerald-400' : 'text-zinc-500 hover:text-white'
            }`}
          >
            Providers
          </button>
        </div>
      </div>

      <div className="mb-3 flex gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-zinc-500">This Month</p>
          <p className="text-xl font-bold text-white">${data.monthly.toFixed(0)}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-widest text-zinc-500">Failed</p>
          <p className="text-xl font-bold text-red-400">{data.failed_payments.count}</p>
        </div>
      </div>

      {tab === 'chart' ? (
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.daily}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#71717a' }} tickFormatter={(v) => v.slice(5)} />
              <YAxis tick={{ fontSize: 10, fill: '#71717a' }} />
              <Tooltip
                contentStyle={{ background: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: '#a1a1aa' }}
              />
              <Line type="monotone" dataKey="total" stroke="#10b981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <div className="h-32 w-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.by_provider} dataKey="total" nameKey="provider" innerRadius={30} outerRadius={55}>
                  {data.by_provider.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-2">
            {data.by_provider.map((p, i) => (
              <div key={p.provider} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-zinc-400 capitalize">{p.provider}</span>
                </span>
                <span className="text-white font-medium">${p.total.toFixed(0)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface DailyRoast {
  date: string;
  total: number;
  free: number;
  paid: number;
  avg_score: number;
}

interface RoastData {
  daily: DailyRoast[];
  today: number;
  this_week: number;
  this_month: number;
  total: number;
  score_distribution: Record<string, number>;
  dimension_averages: Array<{ name: string; avg: number; count: number }>;
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('dashboard_token');
}

export function RoastVolumePanel() {
  const [data, setData] = useState<RoastData | null>(null);
  const [tab, setTab] = useState<'volume' | 'scores' | 'trend'>('volume');

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    fetch('/api/dashboard/roasts', {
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

  const distData = [
    { range: '1-3', count: data.score_distribution['1-3'] || 0, fill: '#ef4444' },
    { range: '4-6', count: data.score_distribution['4-6'] || 0, fill: '#f59e0b' },
    { range: '7-10', count: data.score_distribution['7-10'] || 0, fill: '#22c55e' },
  ];

  return (
    <motion.div
      className="glass-card rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-white">Roast Volume</h3>
        <div className="flex gap-1">
          <button
            onClick={() => setTab('volume')}
            className={`px-3 py-1 text-[10px] uppercase tracking-wider rounded-lg transition-colors ${
              tab === 'volume' ? 'bg-amber-500/20 text-amber-400' : 'text-zinc-500 hover:text-white'
            }`}
          >
            Daily
          </button>
          <button
            onClick={() => setTab('scores')}
            className={`px-3 py-1 text-[10px] uppercase tracking-wider rounded-lg transition-colors ${
              tab === 'scores' ? 'bg-amber-500/20 text-amber-400' : 'text-zinc-500 hover:text-white'
            }`}
          >
            Scores
          </button>
          <button
            onClick={() => setTab('trend')}
            className={`px-3 py-1 text-[10px] uppercase tracking-wider rounded-lg transition-colors ${
              tab === 'trend' ? 'bg-amber-500/20 text-amber-400' : 'text-zinc-500 hover:text-white'
            }`}
          >
            Trend
          </button>
        </div>
      </div>

      <div className="mb-3 flex gap-4 text-xs">
        <div>
          <p className="text-zinc-500">Today</p>
          <p className="text-white font-bold text-lg">{data.today}</p>
        </div>
        <div>
          <p className="text-zinc-500">Week</p>
          <p className="text-white font-bold text-lg">{data.this_week}</p>
        </div>
        <div>
          <p className="text-zinc-500">Month</p>
          <p className="text-white font-bold text-lg">{data.this_month}</p>
        </div>
        <div>
          <p className="text-zinc-500">Total</p>
          <p className="text-white font-bold text-lg">{data.total}</p>
        </div>
      </div>

      {tab === 'volume' ? (
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.daily.slice(-14)}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#71717a' }} tickFormatter={(v) => v.slice(5)} />
              <YAxis tick={{ fontSize: 10, fill: '#71717a' }} />
              <Tooltip
                contentStyle={{ background: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: '#a1a1aa' }}
              />
              <Bar dataKey="free" stackId="a" fill="rgba(255,255,255,0.15)" />
              <Bar dataKey="paid" stackId="a" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : tab === 'scores' ? (
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={distData} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 10, fill: '#71717a' }} />
              <YAxis type="category" dataKey="range" tick={{ fontSize: 11, fill: '#a1a1aa' }} />
              <Tooltip
                contentStyle={{ background: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {distData.map((entry, i) => (
                  <rect key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.daily.filter(d => d.avg_score > 0)}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#71717a' }} tickFormatter={(v) => v.slice(5)} />
              <YAxis domain={[0, 10]} tick={{ fontSize: 10, fill: '#71717a' }} />
              <Tooltip
                contentStyle={{ background: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: '#a1a1aa' }}
              />
              <Line type="monotone" dataKey="avg_score" stroke="#10b981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </motion.div>
  );
}

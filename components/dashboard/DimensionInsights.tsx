'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Killer {
  killer: string;
  count: number;
  pct: number;
}

interface QuickWin {
  fix: string;
  count: number;
  top_impact: string;
}

interface InsightsData {
  biggest_killers: Killer[];
  top_quick_wins: QuickWin[];
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('dashboard_token');
}

export function DimensionInsights() {
  const [data, setData] = useState<InsightsData | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    fetch('/api/dashboard/insights', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(d => { if (!d.error) setData(d); });
  }, []);

  if (!data) {
    return (
      <div className="glass-card rounded-2xl p-6 animate-pulse">
        <div className="h-4 w-40 bg-white/10 rounded mb-4" />
        <div className="h-48 bg-white/5 rounded" />
      </div>
    );
  }

  return (
    <motion.div
      className="glass-card rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-4">Conversion Killers</h3>

      <div className="space-y-2">
        {data.biggest_killers.slice(0, 6).map((k, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-zinc-600 w-4">{i + 1}</span>
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-zinc-300 truncate">{k.killer}</span>
                <span className="text-zinc-500 ml-2">{k.pct}%</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-red-500 to-red-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${k.pct}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {data.top_quick_wins.length > 0 && (
        <>
          <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mt-6 mb-3">Top Quick Wins</h4>
          <div className="space-y-2">
            {data.top_quick_wins.slice(0, 4).map((qw, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span className={`w-1.5 h-1.5 rounded-full ${
                  qw.top_impact === 'high' ? 'bg-emerald-500' :
                  qw.top_impact === 'medium' ? 'bg-amber-500' : 'bg-zinc-500'
                }`} />
                <span className="text-zinc-400 flex-1 truncate">{qw.fix}</span>
                <span className="text-zinc-600">{qw.count}x</span>
              </div>
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
}

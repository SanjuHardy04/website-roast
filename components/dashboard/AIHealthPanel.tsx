'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Cpu, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface DailyCall {
  date: string;
  total: number;
  errors: number;
}

interface AIHealthData {
  success_rate: number;
  avg_generation_time_ms: number;
  errors_24h: number;
  total_calls: number;
  successful_calls: number;
  daily_calls: DailyCall[];
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('dashboard_token');
}

export function AIHealthPanel() {
  const [data, setData] = useState<AIHealthData | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    fetch('/api/dashboard/ai-health', {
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

  const successColor = data.success_rate >= 90 ? '#22c55e' : data.success_rate >= 75 ? '#f59e0b' : '#ef4444';

  return (
    <motion.div
      className="glass-card rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-4">AI Health</h3>

      <div className="grid grid-cols-4 gap-3 mb-4">
        <div className="glass rounded-xl p-3 text-center">
          <CheckCircle className="w-3 h-3 mx-auto mb-1" style={{ color: successColor }} />
          <p className="text-sm font-bold text-white">{data.success_rate}%</p>
          <p className="text-[8px] uppercase tracking-wider text-zinc-500">Success</p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <Clock className="w-3 h-3 mx-auto mb-1 text-blue-400" />
          <p className="text-sm font-bold text-white">{(data.avg_generation_time_ms / 1000).toFixed(1)}s</p>
          <p className="text-[8px] uppercase tracking-wider text-zinc-500">Avg Time</p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <AlertTriangle className="w-3 h-3 mx-auto mb-1 text-red-400" />
          <p className="text-sm font-bold text-white">{data.errors_24h}</p>
          <p className="text-[8px] uppercase tracking-wider text-zinc-500">Errors 24h</p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <Cpu className="w-3 h-3 mx-auto mb-1 text-purple-400" />
          <p className="text-sm font-bold text-white">{data.total_calls}</p>
          <p className="text-[8px] uppercase tracking-wider text-zinc-500">Total Calls</p>
        </div>
      </div>

      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data.daily_calls.slice(-14)}>
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#71717a' }} tickFormatter={(v) => v.slice(5)} />
            <YAxis tick={{ fontSize: 9, fill: '#71717a' }} />
            <Tooltip
              contentStyle={{ background: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 11 }}
              labelStyle={{ color: '#a1a1aa' }}
            />
            <Bar dataKey="total" stackId="a" fill="rgba(255,255,255,0.1)" />
            <Bar dataKey="errors" stackId="a" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

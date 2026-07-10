'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { StatCard } from './StatCard';
import { DollarSign, Flame, Users, BarChart3, TrendingUp } from 'lucide-react';

interface Stats {
  total_revenue_combined: number;
  total_roasts: number;
  paying_users: number;
  avg_score: number;
  total_unique_ips: number;
  repeat_users: number;
}

const DASHBOARD_TOKEN_KEY = 'dashboard_token';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(DASHBOARD_TOKEN_KEY);
}

export function StatsBar() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) return;

    fetch('/api/dashboard/stats', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        if (!data.error) setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="glass-card rounded-2xl p-5 animate-pulse">
            <div className="h-3 w-20 bg-white/10 rounded mb-3" />
            <div className="h-8 w-24 bg-white/10 rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  return (
    <motion.div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <StatCard
        label="Total Revenue"
        value={`$${stats.total_revenue_combined.toFixed(0)}`}
        sublabel={`${stats.total_unique_ips} unique visitors`}
        icon={<DollarSign className="w-4 h-4" />}
        trend="up"
        color="emerald"
      />
      <StatCard
        label="Roasts Done"
        value={stats.total_roasts}
        sublabel={`${stats.repeat_users} repeat users`}
        icon={<Flame className="w-4 h-4" />}
        trend="up"
        color="amber"
      />
      <StatCard
        label="Paying Users"
        value={stats.paying_users}
        sublabel={`${(stats.paying_users / Math.max(stats.total_unique_ips, 1) * 100).toFixed(0)}% conversion`}
        icon={<Users className="w-4 h-4" />}
        trend="up"
        color="blue"
      />
      <StatCard
        label="Avg Score"
        value={stats.avg_score.toFixed(1)}
        sublabel="out of 10"
        icon={<BarChart3 className="w-4 h-4" />}
        trend="neutral"
        color={stats.avg_score >= 5 ? 'emerald' : 'red'}
      />
    </motion.div>
  );
}

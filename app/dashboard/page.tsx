'use client';

import { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence } from 'motion/react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { StatsBar } from '@/components/dashboard/StatsBar';
import { FunnelPanel } from '@/components/dashboard/FunnelPanel';
import { RevenuePanel } from '@/components/dashboard/RevenuePanel';
import { RoastVolumePanel } from '@/components/dashboard/RoastVolumePanel';
import { DimensionInsights } from '@/components/dashboard/DimensionInsights';
import { UserPanel } from '@/components/dashboard/UserPanel';
import { AIHealthPanel } from '@/components/dashboard/AIHealthPanel';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { AethOSConnect } from '@/components/dashboard/AethOSConnect';

const TOKEN_KEY = 'dashboard_token';

export default function DashboardPage() {
  const [token, setToken] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(TOKEN_KEY);
    if (stored) {
      fetch('/api/dashboard/stats', {
        headers: { 'Authorization': `Bearer ${stored}` },
      })
        .then(res => res.json())
        .then(data => {
          if (!data.error) {
            setToken(stored);
          }
          setChecking(false);
        })
        .catch(() => setChecking(false));
    } else {
      setChecking(false);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const testToken = inputValue.trim();
    const res = await fetch('/api/dashboard/stats', {
      headers: { 'Authorization': `Bearer ${testToken}` },
    });
    const data = await res.json();

    if (data.error) {
      setError('Invalid dashboard token');
      return;
    }

    localStorage.setItem(TOKEN_KEY, testToken);
    setToken(testToken);
  };

  const handleLock = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-4">
        <Head>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <motion.div
          className="glass-card rounded-2xl p-8 w-full max-w-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex justify-center mb-6">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
              <Lock className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
          <h1 className="text-xl font-bold text-center text-white mb-2">Dashboard Access</h1>
          <p className="text-xs text-zinc-500 text-center mb-6">Enter your dashboard token to continue</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Dashboard token"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors pr-10"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <p className="text-xs text-red-400 text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-emerald-500 text-black text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-emerald-400 transition-colors"
            >
              Enter Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <DashboardLayout
      statsBar={
        <div className="relative">
          <button
            onClick={handleLock}
            className="absolute -top-2 right-0 text-[9px] uppercase tracking-wider text-zinc-600 hover:text-zinc-400 transition-colors z-10"
          >
            Lock Dashboard
          </button>
          <StatsBar />
        </div>
      }
      funnelPanel={<FunnelPanel />}
      revenuePanel={<RevenuePanel />}
      roastVolumePanel={<RoastVolumePanel />}
      dimensionInsights={<DimensionInsights />}
      userPanel={<UserPanel />}
      aiHealthPanel={<AIHealthPanel />}
      activityFeed={<ActivityFeed />}
    >
      <AethOSConnect />
    </DashboardLayout>
  );
}

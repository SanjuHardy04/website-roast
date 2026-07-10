'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Flame, DollarSign, Mail, Ban } from 'lucide-react';

interface Activity {
  type: string;
  time: string;
  detail: string;
  id: string;
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('dashboard_token');
}

const activityConfig: Record<string, { icon: React.ReactNode; color: string }> = {
  roast_completed: { icon: <Flame className="w-3 h-3" />, color: 'text-amber-400' },
  sample_roast: { icon: <Flame className="w-3 h-3" />, color: 'text-zinc-500' },
  payment_received: { icon: <DollarSign className="w-3 h-3" />, color: 'text-emerald-400' },
  payment_failed: { icon: <Ban className="w-3 h-3" />, color: 'text-red-400' },
  email_delivered: { icon: <Mail className="w-3 h-3" />, color: 'text-blue-400' },
  email_failed: { icon: <Mail className="w-3 h-3" />, color: 'text-red-400' },
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function ActivityFeed() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) return;

    const fetchActivity = () => {
      fetch('/api/dashboard/activity', {
        headers: { 'Authorization': `Bearer ${token}` },
      })
        .then(res => res.json())
        .then(d => {
          if (!d.error) setActivities(d.activities);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    };

    fetchActivity();
    const interval = setInterval(fetchActivity, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="glass-card rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-white">Activity</h3>
        <span className="text-[10px] text-zinc-500">Live</span>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="flex items-center gap-3 animate-pulse">
              <div className="w-6 h-6 rounded-full bg-white/5" />
              <div className="flex-1">
                <div className="h-3 w-32 bg-white/10 rounded mb-1" />
                <div className="h-2 w-20 bg-white/5 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-1 max-h-80 overflow-y-auto">
          {activities.map((a, i) => {
            const config = activityConfig[a.type] || { icon: null, color: 'text-zinc-400' };
            return (
              <motion.div
                key={`${a.id}-${i}`}
                className="flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-white/5 transition-colors"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: i * 0.02 }}
              >
                <div className={`p-1.5 rounded-full bg-white/5 ${config.color}`}>
                  {config.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-zinc-300 truncate">{a.detail}</p>
                  <p className="text-[9px] text-zinc-600 mt-0.5">{timeAgo(a.time)}</p>
                </div>
              </motion.div>
            );
          })}
          {activities.length === 0 && (
            <p className="text-xs text-zinc-600 text-center py-8">No activity yet</p>
          )}
        </div>
      )}
    </motion.div>
  );
}

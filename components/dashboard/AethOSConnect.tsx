'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Link2, AlertCircle } from 'lucide-react';
import { toast } from '@/components/ui/Toast';

export function AethOSConnect() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState<'url' | 'key' | null>(null);
  const [webhookUrl, setWebhookUrl] = useState('');
  const [apiKey, setApiKey] = useState('');

  const handleConnect = async () => {
    const token = localStorage.getItem('dashboard_token');
    if (!token) return;

    try {
      const res = await fetch('/api/aethos-connect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.webhookUrl && data.apiKey) {
        setWebhookUrl(data.webhookUrl);
        setApiKey(data.apiKey);
        setIsOpen(true);
      } else {
        toast({ title: 'Error', message: data.error || 'Failed to connect', type: 'error' });
      }
    } catch {
      toast({ title: 'Error', message: 'Failed to connect to AethOS', type: 'error' });
    }
  };

  const copyToClipboard = (text: string, type: 'url' | 'key') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
    toast({ title: 'Copied!', message: `${type === 'url' ? 'Webhook URL' : 'API Key'} copied to clipboard`, type: 'success' });
  };

  const envContent = `# AethOS Analytics Integration
AETHOS_WEBHOOK_URL=${webhookUrl}
AETHOS_API_KEY=${apiKey}`;

  const copyEnv = () => {
    navigator.clipboard.writeText(envContent);
    toast({ title: 'Copied!', message: 'Full .env snippet copied', type: 'success' });
  };

  if (!isOpen) {
    return (
      <motion.button
        onClick={handleConnect}
        className="glass-button bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-xl hover:border-emerald-400/50 hover:bg-gradient-to-br hover:from-emerald-500/30 hover:to-emerald-500/10 hover:shadow-[0_8px_24px_rgba(16,185,129,0.3),0_0_60px_rgba(16,185,129,0.15)] transition-all duration-300 flex items-center gap-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Link2 className="w-4 h-4" />
        <span>CONNECT TO AETHOS</span>
        <span className="text-[9px] bg-emerald-500/20 px-1.5 py-0.5 rounded">30s</span>
      </motion.button>
    );
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setIsOpen(false)}
    >
      <motion.div
        className="glass-card rounded-2xl p-6 w-full max-w-md border-emerald-500/30"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
              <Link2 className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Connected to AethOS</h2>
              <p className="text-xs text-zinc-500">Copy these to your RoastMyPage .env file</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-full p-2 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            <AlertCircle className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1 block">Webhook URL</label>
            <div className="relative">
              <input
                type="text"
                value={webhookUrl}
                readOnly
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 pr-12"
              />
              <button
                onClick={() => copyToClipboard(webhookUrl, 'url')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-emerald-400 transition-colors"
                aria-label="Copy webhook URL"
              >
                {copied === 'url' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1 block">API Key</label>
            <div className="relative">
              <input
                type="text"
                value={apiKey}
                readOnly
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 pr-12"
              />
              <button
                onClick={() => copyToClipboard(apiKey, 'key')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-emerald-400 transition-colors"
                aria-label="Copy API key"
              >
                {copied === 'key' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-4 mb-4">
          <label className="text-[10px] uppercase tracking-wider text-zinc-500 mb-2 block">Full .env snippet</label>
          <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap">{envContent}</pre>
          <button
            onClick={copyEnv}
            className="mt-3 w-full py-2 bg-zinc-800 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-wider text-white hover:bg-zinc-700 transition-colors"
          >
            Copy All
          </button>
        </div>

        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-300">
          <p className="font-medium mb-1">Next Steps:</p>
          <ol className="space-y-1 list-decimal list-inside">
            <li>Add the variables above to your <code className="font-mono">.env.local</code></li>
            <li>Restart your dev server: <code className="font-mono">npm run dev</code></li>
            <li>Events will auto-send to AethOS Dashboard</li>
          </ol>
        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="w-full mt-4 py-2 bg-emerald-500 text-black text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-emerald-400 transition-colors"
        >
          Done
        </button>
      </motion.div>
    </motion.div>
  );
}
'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Link2, FileText, Mail } from 'lucide-react';

interface InputPanelProps {
  initialUrl?: string;
  onProceed: (data: { url: string; text: string; honeypot: string; email?: string }) => void;
}

export function InputPanel({ initialUrl = '', onProceed }: InputPanelProps) {
  const [mode, setMode] = useState<'url' | 'text'>('url');
  const [url, setUrl] = useState(initialUrl);
  const [text, setText] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [email, setEmail] = useState('');
  
  const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;
  const isValid = mode === 'url' ? url.length > 5 && url.includes('.') : text.length > 100;

  return (
    <motion.div 
      className="w-full max-w-3xl mx-auto glass-glow-intense rounded-2xl p-4 sm:p-6 md:p-8 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Honeypot — invisible to humans, irresistible to bots */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="absolute opacity-0 top-0 left-0 h-0 w-0 -z-10"
        aria-hidden="true"
      />

      {/* Animated background glow */}
      <motion.div
        className="absolute -right-24 -top-24 w-60 h-60 bg-gradient-to-br from-emerald-500/15 to-transparent rounded-full blur-[100px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tighter text-white mb-1">Prepare for Audit</h2>
            <p className="text-zinc-500 text-[10px] sm:text-xs uppercase tracking-widest">Our AI acts as a cynical visitor. Input data.</p>
          </div>
          <div className="flex glass rounded-full p-1">
            <motion.button 
              className={`px-3 sm:px-4 py-2 text-[10px] sm:text-xs uppercase tracking-widest font-bold transition-colors rounded-full ${mode === 'url' ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
              onClick={() => setMode('url')}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-1.5">
                <Link2 className="w-3 h-3" />
                URL Data
              </span>
            </motion.button>
            <motion.button 
              className={`px-3 sm:px-4 py-2 text-[10px] sm:text-xs uppercase tracking-widest font-bold transition-colors rounded-full ${mode === 'text' ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
              onClick={() => setMode('text')}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-1.5">
                <FileText className="w-3 h-3" />
                Raw Text
              </span>
            </motion.button>
          </div>
        </div>

        <div className="space-y-5">
          {mode === 'url' ? (
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-300">Target URL</label>
              <Input 
                type="url" 
                placeholder="https://yourwebsite.com" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="h-12 sm:h-14 bg-[rgba(255,255,255,0.05)] border-white/10 focus-visible:border-emerald-500/50 rounded-xl tracking-wider text-sm" 
              />
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                <span className="text-emerald-500 font-bold">INFO/</span> We extract readable text. Protected sites may fail.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-300">Raw Page Copy</label>
                <span className={`text-[10px] uppercase tracking-widest font-bold ${wordCount > 50 ? 'text-emerald-500' : 'text-zinc-500'}`}>
                  {wordCount} words {wordCount > 50 && '/ OK'}
                </span>
              </div>
              <textarea 
                className="w-full h-48 sm:h-56 bg-[rgba(255,255,255,0.05)] border border-white/10 rounded-xl p-4 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50 resize-none placeholder:text-zinc-600 font-mono"
                placeholder="Paste everything your user sees: Headings, subtext, button copy, testimonials..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              {wordCount > 0 && wordCount < 50 && (
                <p className="text-[10px] uppercase tracking-widest text-emerald-500 font-bold">REQUIREMENT: At least 50 words.</p>
              )}
            </div>
          )}

          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-300 flex items-center gap-2">
              <Mail className="w-3 h-3" />
              Email Report (optional)
            </label>
            <Input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 bg-[rgba(255,255,255,0.05)] border-white/10 focus-visible:border-emerald-500/50 rounded-xl tracking-wider text-sm"
            />
          </div>

          <div className="pt-5 border-t border-white/10">
            <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-zinc-600 mb-4 text-center sm:text-right">
              AI-powered analysis — results may vary
            </p>
            <div className="flex justify-end">
              <motion.div
                whileHover={{ scale: isValid ? 1.02 : 1 }}
                whileTap={{ scale: isValid ? 0.98 : 1 }}
              >
                <Button
                  size="lg"
                  onClick={() => onProceed({ url: mode === 'url' ? url : '', text: mode === 'text' ? text : '', honeypot, email: email || undefined })}
                  disabled={!isValid}
                  className="w-full sm:w-auto bg-white text-black hover:bg-zinc-200 font-bold px-6 sm:px-8 rounded-xl"
                >
                  Deploy Audit
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

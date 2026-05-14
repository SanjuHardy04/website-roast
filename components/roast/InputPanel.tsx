'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface InputPanelProps {
  initialUrl?: string;
  onProceed: (data: { url: string; text: string }) => void;
}

export function InputPanel({ initialUrl = '', onProceed }: InputPanelProps) {
  const [mode, setMode] = useState<'url' | 'text'>('url');
  const [url, setUrl] = useState(initialUrl);
  const [text, setText] = useState('');
  
  const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;
  const isValid = mode === 'url' ? url.length > 5 && url.includes('.') : text.length > 100;

  return (
    <div className="w-full max-w-3xl mx-auto rounded-none border border-[rgba(255,255,255,0.15)] bg-transparent shadow-xl p-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold uppercase tracking-tighter text-white mb-2">Prepare for Audit</h2>
          <p className="text-zinc-500 text-xs uppercase tracking-widest">Our AI acts as a cynical visitor. Input data.</p>
        </div>
        <div className="flex bg-transparent border border-[rgba(255,255,255,0.15)] rounded-none p-1">
          <button 
            className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${mode === 'url' ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
            onClick={() => setMode('url')}
          >
            URL Data
          </button>
          <button 
            className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${mode === 'text' ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
            onClick={() => setMode('text')}
          >
            Raw Text
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {mode === 'url' ? (
          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-300">Target URL</label>
            <Input 
              type="url" 
              placeholder="https://yourwebsite.com" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="h-14 bg-transparent border-[rgba(255,255,255,0.15)] focus-visible:border-white rounded-none tracking-widest text-sm" 
            />
            <p className="text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <span className="text-emerald-500 font-bold">INFO/</span> We extract readable text. Protected sites may fail.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-300">Raw Page Copy</label>
              <span className={`text-[10px] uppercase tracking-widest font-bold ${wordCount > 50 ? 'text-emerald-500' : 'text-zinc-500'}`}>
                {wordCount} words {wordCount > 50 && '/ OK'}
              </span>
            </div>
            <textarea 
              className="w-full h-64 bg-transparent border border-[rgba(255,255,255,0.15)] rounded-none p-4 text-sm text-zinc-300 focus:outline-none focus:border-white focus:ring-0 resize-none placeholder:text-zinc-600 font-mono"
              placeholder="Paste everything your user sees: Headings, subtext, button copy, testimonials..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            {wordCount > 0 && wordCount < 50 && (
              <p className="text-[10px] uppercase tracking-widest text-emerald-500 font-bold">REQUIREMENT: At least 50 words.</p>
            )}
          </div>
        )}

        <div className="pt-6 border-t border-[rgba(255,255,255,0.15)] flex justify-end">
          <Button 
            size="lg" 
            onClick={() => onProceed({ url: mode === 'url' ? url : '', text: mode === 'text' ? text : '' })}
            disabled={!isValid}
            className="w-full sm:w-auto bg-white text-black hover:bg-zinc-200 font-bold px-8"
          >
            Deploy Audit
          </Button>
        </div>
      </div>
    </div>
  );
}

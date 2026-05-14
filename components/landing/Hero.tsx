'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function Hero() {
  const router = useRouter();
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      router.push(`/roast?url=${encodeURIComponent(url)}`);
    } else {
      router.push('/roast');
    }
  };

  return (
    <section className="relative pt-20 pb-20 w-full min-h-[80vh] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute right-0 sm:right-12 top-12 sm:top-1/4 flex flex-col gap-4 sm:max-w-[200px] text-right pointer-events-none z-0 px-4 sm:px-0">
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-emerald-500">Available 2024</span>
        <p className="text-xs leading-relaxed opacity-60">We engineer audits that challenge the boundaries of contemporary conversion optimization through radical simplicity.</p>
      </div>
      
      <div className="flex flex-col items-center z-10 select-none pb-12 w-full text-center">
        <div className="massive-text outline-text">LOSING</div>
        <div className="massive-text mt-[-5vw] md:mt-[-40px]">MONEY</div>
      </div>

      <div className="relative z-20 w-full max-w-xl mx-auto px-4 mt-8 flex flex-col items-center">
        <p className="text-xs tracking-widest uppercase opacity-60 mb-6 text-center">
          Find out exactly why in 60 seconds. A brutal, 10-point AI conversion audit.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 w-full mb-8">
          <Input 
            type="url" 
            placeholder="https://yourwebsite.com" 
            className="h-14 text-sm bg-transparent border-[rgba(255,255,255,0.15)] focus-visible:border-white text-white w-full rounded-none tracking-widest placeholder:opacity-30"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <Button type="submit" size="lg" className="h-14 w-full sm:w-auto px-8 bg-white text-black hover:bg-zinc-200 uppercase tracking-widest text-xs font-bold rounded-none">
            Start Audit
          </Button>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] uppercase tracking-widest text-zinc-500 mb-12">
          <span>Instant Report</span>
          <span className="opacity-30 md:inline hidden">/</span>
          <button type="button" onClick={() => router.push('/roast')} className="hover:text-white transition-colors">Paste Text Instead</button>
        </div>
      </div>

      <div className="fixed top-0 left-12 h-full flex items-center justify-center pointer-events-none hidden lg:flex z-0">
        <div className="vertical-text">Defying drop-offs through Logic</div>
      </div>
    </section>
  );
}

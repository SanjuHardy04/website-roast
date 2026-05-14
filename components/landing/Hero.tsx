'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight, Link2 } from 'lucide-react';

export function Hero() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      router.push(`/roast?url=${encodeURIComponent(url)}`);
    } else {
      router.push('/roast');
    }
  };

  return (
    <section ref={containerRef} className="relative pt-16 pb-20 px-4 min-h-[80vh] flex flex-col items-center justify-center">
      {/* Simple background - no motion on mobile */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] to-[#0A0A0A]" />
      
      {/* Static gradient orbs on desktop only */}
      {!isMobile && (
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-gradient-to-br from-emerald-500/10 to-transparent blur-[100px]" />
      )}

      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-xl">
        {/* Feature pills - static on mobile */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <span className="text-[10px] uppercase tracking-widest text-emerald-500 font-semibold">60s Analysis</span>
          <span className="text-zinc-600">•</span>
          <span className="text-[10px] uppercase tracking-widest text-emerald-500 font-semibold">AI-Powered</span>
          <span className="text-zinc-600">•</span>
          <span className="text-[10px] uppercase tracking-widest text-emerald-500 font-semibold">10-Point</span>
        </div>

        {/* Main headline - no parallax on mobile */}
        <div className="mb-6 w-full">
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-['Bebas_Neue'] uppercase tracking-wider leading-none text-white">
            Losing
          </h1>
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-['Bebas_Neue'] uppercase tracking-wider leading-none text-emerald-500 -mt-1 sm:-mt-2">
            Money
          </h1>
        </div>

        <p className="text-xs sm:text-sm tracking-widest uppercase text-zinc-500 mb-6 max-w-md">
          Find out exactly why in 60 seconds. A brutal, 10-point AI conversion audit.
        </p>

        {/* Form - Simple and clean */}
        <div className="w-full">
          <div className="relative rounded-xl overflow-hidden mb-3" style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}>
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <Link2 size={16} className="text-zinc-500" />
            </div>
            <input
              type="url"
              placeholder="https://yourwebsite.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full h-12 pl-10 pr-4 bg-transparent text-white text-sm placeholder:text-zinc-600 focus:outline-none"
            />
          </div>
          
          <button
            onClick={handleSubmit}
            className="w-full h-12 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-xl active:scale-[0.98] transition-transform"
          >
            Start Audit
          </button>
        </div>

        {/* Trust badges */}
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-zinc-600 mt-4">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            Instant Report
          </span>
          <button
            onClick={() => router.push('/roast')}
            className="border-b border-zinc-700 pb-0.5"
          >
            Paste Text Instead
          </button>
        </div>
      </div>
    </section>
  );
}
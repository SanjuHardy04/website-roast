'use client';

import { useState, useEffect } from 'react';

const MESSAGES = [
  "Fetching page structure...",
  "Analyzing headline clarity...",
  "Checking value proposition...",
  "Measuring CTA strength...",
  "Scanning for trust signals...",
  "Evaluating social proof...",
  "Testing objection handling...",
  "Checking readability...",
  "Detecting urgency signals...",
  "Measuring next-step friction...",
  "Calculating overall conversion score...",
  "Generating rewrite suggestions...",
  "Finalizing your report..."
];

export function ScanningScreen({ streamText }: { streamText: string }) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMsgIndex((prev) => (prev < MESSAGES.length - 1 ? prev + 1 : prev));
    }, 3500);
    return () => clearInterval(msgTimer);
  }, []);

  const formatTime = (sec: number) => `0:${sec.toString().padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 bg-[#0A0A0A] flex flex-col items-center justify-center overflow-hidden">
      {/* Scanline */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        <div className="w-full h-[1px] bg-white shadow-[0_0_10px_#FFFFFF] animate-scanline opacity-50"></div>
      </div>
      
      {/* Ambient glow removed for structural feel */}

      <div className="relative z-20 flex flex-col items-center max-w-lg w-full px-6">
        <div className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-[rgba(255,255,255,0.1)] border-t-white rounded-none animate-spin mb-6 sm:mb-8"></div>

        <h2 className="text-sm sm:text-xl font-bold uppercase tracking-widest text-white mb-2 text-center min-h-[2.5rem] sm:min-h-[2rem] flex items-center justify-center px-2">
          {MESSAGES[msgIndex]}
        </h2>

        <div className="flex items-center gap-2 sm:gap-4 text-[9px] sm:text-[10px] uppercase tracking-widest text-zinc-500 mb-8 sm:mb-12">
          <span>{formatTime(elapsed)} elapsed</span>
          <span className="w-[1px] h-3 bg-zinc-600"></span>
          <span className="animate-blink text-emerald-500">[ SYSTEM_PROCESSING ]</span>
        </div>

        {/* Live streaming JSON preview (blurred/faded) */}
        <div className="w-full h-24 sm:h-32 bg-transparent border border-[rgba(255,255,255,0.15)] rounded-none p-3 sm:p-4 overflow-hidden relative">
          <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10"></div>
          <pre className="text-[8px] sm:text-[10px] font-mono text-zinc-600 whitespace-pre-wrap opacity-50 uppercase tracking-widest">
            {streamText || "{\n  \"SYSTEM\": \"INITIALIZING_ENGINE\"\n..."}
          </pre>
        </div>
      </div>
    </div>
  );
}

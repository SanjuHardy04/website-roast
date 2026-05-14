'use client';

import Link from 'next/link';

export function SamplePreview() {
  return (
    <section className="py-12 md:py-16 relative overflow-hidden bg-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-tighter mb-2 text-white">
            Data Extraction
          </h2>
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-zinc-500">
            Clinical breakdown of your structural psychology.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Report Card */}
          <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl p-5 sm:p-6">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/5">
              {/* Score Ring - Simple SVG */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="264" strokeDashoffset="125" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl sm:text-3xl font-bold text-white">5.6</span>
                  <span className="text-[9px] text-zinc-500 uppercase">Score</span>
                </div>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold uppercase text-white mb-1">
                  Structural Integrity Compromised
                </h3>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">
                  Your value proposition is hidden.
                </p>
              </div>
            </div>

            {/* Score Items */}
            <div className="space-y-4">
              {[
                { name: 'Headline Clarity', score: 4.0 },
                { name: 'CTA Strength', score: 8.0 },
              ].map((item, i) => (
                <div key={item.name} className="bg-white/5 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest font-bold text-white">{item.name}</span>
                    <span className={`text-xs sm:text-sm font-mono font-bold ${i === 1 ? 'text-emerald-400' : 'text-white/70'}`}>
                      {item.score}/10
                    </span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full">
                    <div
                      className={`h-full rounded-full ${i === 1 ? 'bg-emerald-500' : 'bg-white/50'}`}
                      style={{ width: `${item.score * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-6">
            <Link
              href="/sample"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full"
            >
              View Interactive Mode
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
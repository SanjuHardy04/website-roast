'use client';

import { useState } from 'react';

const steps = [
  {
    step: 1,
    emoji: '🔗',
    title: 'Paste your URL',
    description: 'Drop in your landing page URL or paste your copy directly.',
  },
  {
    step: 2,
    emoji: '$',
    title: 'Pay once ($5)',
    description: 'No subscriptions. One-time secure payment.',
  },
  {
    step: 3,
    emoji: '📊',
    title: 'Get your audit',
    description: 'In 60 seconds, get a brutal, 10-point diagnostic report.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-12 md:py-16 relative bg-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-white">
            How it works
          </h2>
          <p className="text-zinc-400 text-sm">
            Stop guessing why visitors aren't converting.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {steps.map((item, i) => (
            <div
              key={item.step}
              className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-xl">
                  {item.emoji}
                </div>
                <span className="text-xs text-zinc-600 font-mono">0{item.step}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2 text-white">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
'use client';

import { useState } from 'react';

const faqs = [
  {
    q: "What is a conversion roast?",
    a: "It's an automated audit of your landing page copy. Our AI exposes why people aren't signing up or buying."
  },
  {
    q: "How is this different from free AI tools?",
    a: "RoastMyPage uses a custom system forcing AI to evaluate exactly 10 specific conversion dimensions."
  },
  {
    q: "What if my score is low?",
    a: "Most pages score between 4 and 6. A low score tells you where you're losing money and how to fix it."
  },
  {
    q: "Can I roast the same page again?",
    a: "Yes. If you update your page, you can purchase a new roast to see your new score."
  },
  {
    q: "Do you save my data?",
    a: "We save the generated report so you have a permalink. We do not use your landing page copy to train models."
  },
  {
    q: "Refund policy?",
    a: "If the tool fails to generate a report due to technical error, you will be refunded. You paid for the truth."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-12 md:py-16 relative bg-[#0A0A0A]">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-8 text-white">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details key={i} className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl overflow-hidden">
              <summary className="px-4 py-3 text-sm font-medium text-white cursor-pointer list-none flex items-center justify-between active:bg-white/5">
                <span>{faq.q}</span>
                <span className="text-zinc-500 text-lg">+</span>
              </summary>
              <div className="px-4 pb-4">
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/5 pt-3 mt-1">
                  {faq.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
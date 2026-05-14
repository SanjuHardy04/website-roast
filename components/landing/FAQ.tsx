'use client';

import { useState } from 'react';

const faqs = [
  {
    q: "What is a conversion roast?",
    a: "It's an automated audit of your landing page copy. Our AI exposes why people aren't signing up or buying. Think of it as a brutally honest friend who tells you exactly what's wrong."
  },
  {
    q: "How is this different from free AI tools?",
    a: "RoastMyPage uses a custom system forcing AI to evaluate exactly 10 specific conversion dimensions. It's not just asking AI to 'review your page' — it's a structured diagnostic tool."
  },
  {
    q: "What if my score is low?",
    a: "Most pages score between 4 and 6. A low score tells you exactly where you're losing money and exactly how to fix it. Knowledge is power, especially when it's this specific."
  },
  {
    q: "Can I roast the same page again?",
    a: "Yes. If you update your page, you can purchase a new roast to see your new score. Track your improvements over time."
  },
  {
    q: "Do you save my data?",
    a: "We save the generated report so you have a permalink to share. We do not use your landing page copy to train any AI models. Your intellectual property stays yours."
  },
  {
    q: "Refund policy?",
    a: "If the tool fails to generate a report due to a technical error, you will be refunded. Otherwise, you paid for the truth — even if it hurts."
  }
];

function FAQItem({ faq, index, isOpen, onClick }: { faq: typeof faqs[0]; index: number; isOpen: boolean; onClick: () => void }) {
  return (
    <div 
      className="rounded-xl overflow-hidden bg-[#111114] border border-white/10"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <button
        className={`w-full px-5 py-4 text-left flex items-center justify-between gap-4 transition-colors duration-200 active:bg-[#1a1a1a] ${
          isOpen ? 'bg-[#161616]' : ''
        }`}
        onClick={onClick}
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <span className={`font-semibold text-sm sm:text-base transition-colors duration-200 ${
          isOpen ? 'text-emerald-400' : 'text-white'
        }`}>
          {faq.q}
        </span>
        <span
          className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            isOpen ? 'bg-emerald-500/20' : 'bg-white/10'
          }`}
        >
          <svg 
            width="14" 
            height="14" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke={isOpen ? '#10b981' : '#71717a'} 
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ 
              transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
              transition: 'transform 0.25s ease-out'
            }}
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      
      <div 
        className="overflow-hidden"
        style={{ 
          maxHeight: isOpen ? '500px' : '0',
          opacity: isOpen ? 1 : 0,
          transition: 'max-height 0.3s ease-out, opacity 0.25s ease-out'
        }}
      >
        <div className="px-5 pb-4 pt-1 border-t border-white/5">
          <p className="text-sm text-zinc-400 leading-relaxed">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 sm:py-20 relative overflow-hidden bg-[#0A0A0A]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] bg-gradient-to-br from-emerald-500/5 to-transparent rounded-full blur-[120px]" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-white tracking-tight">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
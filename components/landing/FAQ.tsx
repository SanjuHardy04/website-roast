'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FAQ() {
  const faqs = [
    {
      q: "What is a conversion roast?",
      a: "It's an automated, brutal, diagnostic audit of your landing page copy and structure. Our AI acts as a cynical, busy visitor who doesn't care about your feelings, to expose why people aren't signing up or buying."
    },
    {
      q: "How is this different from free AI tools?",
      a: "If you paste your site into ChatGPT, it will give you polite, generic compliments. RoastMyPage uses a highly custom, constrained prompt system forcing the AI to evaluate exactly 10 specific conversion dimensions, penalize vagueness, and highlight critical friction points."
    },
    {
      q: "What if my score is low?",
      a: "That's the point. Most pages score between 4 and 6. A low score tells you exactly where you're losing money and gives you a prioritized list of quick wins to fix it."
    },
    {
      q: "Can I roast the same page again?",
      a: "Yes. Your payment token is valid for one roast. If you update your page, you'll need to purchase a new roast to see your new score. Some users roast, fix, and re-roast to hit 8+."
    },
    {
      q: "Do you save my data?",
      a: "We save the generated report so you have a permalink to share or refer back to. We do not use your landing page copy to train any models."
    },
    {
      q: "Refund policy?",
      a: "If the tool fails to generate a report due to a technical error, you will be refunded automatically. Because this is a digital analysis service and costs compute time, we don't offer refunds for low scores. You paid for the truth."
    }
  ];

  return (
    <section id="faq" className="py-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-display font-bold text-center mb-12">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.q} answer={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="border border-border rounded-lg bg-surface/50 overflow-hidden">
      <button 
        className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium text-white">{question}</span>
        <ChevronDown className={cn("w-5 h-5 text-zinc-500 transition-transform duration-200", open && "rotate-180")} />
      </button>
      
      <div 
        className={cn(
          "px-6 overflow-hidden transition-all duration-300 ease-in-out text-sm text-zinc-400",
          open ? "max-h-96 pb-4 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <p className="leading-relaxed border-t border-border pt-4 mt-1">{answer}</p>
      </div>
    </div>
  );
}

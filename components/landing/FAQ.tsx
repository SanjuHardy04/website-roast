'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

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

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="relative overflow-hidden rounded-xl glass-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 pointer-events-none"
        animate={{ background: open ? 'linear-gradient(to right, rgba(16,185,129,0.05), transparent)' : 'none' }}
      />

      <button
        className={`
          w-full px-6 py-5 flex items-center justify-between text-left
          relative z-10 transition-colors duration-300
          hover:bg-[rgba(255,255,255,0.02)]
        `}
        onClick={() => setOpen(!open)}
      >
        <motion.span
          className="font-medium text-white pr-4"
          animate={{ color: open ? '#10b981' : '#fff' }}
          transition={{ duration: 0.3 }}
        >
          {question}
        </motion.span>
        <motion.div
          animate={{ rotate: open ? 180 : 0, scale: open ? 1.1 : 1 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <div className="w-8 h-8 rounded-lg glass flex items-center justify-center">
            <ChevronDown className="w-4 h-4 text-emerald-400" />
          </div>
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="px-6 pb-5 relative z-10">
              <motion.div
                className="h-px bg-gradient-to-r from-emerald-500/50 via-[rgba(255,255,255,0.1)] to-transparent mb-4"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
              />
              <p className="text-zinc-400 text-sm leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-24 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-emerald-500/5 to-transparent blur-[150px]"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <motion.h2
          className="text-4xl font-bold text-center mb-12 text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.q} answer={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
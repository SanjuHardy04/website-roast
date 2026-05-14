'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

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

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 sm:py-28 relative overflow-hidden bg-[#0A0A0A]">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-emerald-500/5 to-transparent rounded-full blur-[180px]" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl relative z-10">
        <motion.h2 
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 sm:mb-16 text-white tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="glass-card rounded-2xl overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <motion.button
                className="w-full px-6 sm:px-8 py-5 sm:py-6 text-left flex items-center justify-between gap-4 group"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                whileTap={{ scale: 0.99 }}
              >
                <span className="text-sm sm:text-base md:text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">
                  {faq.q}
                </span>
                <motion.div
                  className="w-8 h-8 rounded-full glass flex items-center justify-center flex-shrink-0"
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg className="w-4 h-4 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </motion.div>
              </motion.button>
              
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 sm:px-8 pb-6 sm:pb-8 border-t border-white/5 pt-4">
                      <motion.p 
                        className="text-sm sm:text-base text-zinc-400 leading-relaxed"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        {faq.a}
                      </motion.p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
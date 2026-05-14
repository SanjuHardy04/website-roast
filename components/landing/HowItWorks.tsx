'use client';

import { motion } from 'motion/react';

const steps = [
  {
    step: 1,
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
    title: 'Paste your URL',
    description: 'Drop in your landing page URL or paste your copy directly. Takes 5 seconds.',
  },
  {
    step: 2,
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v12M6 12h12" />
      </svg>
    ),
    title: 'Pay once ($5)',
    description: 'No subscriptions. One-time secure payment. Get results instantly.',
  },
  {
    step: 3,
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: 'Get your audit',
    description: 'In 60 seconds, get a brutal, 10-point diagnostic report with fixes.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 relative overflow-hidden bg-[#0A0A0A]">
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div 
          className="w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-[150px]"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            How it works
          </motion.h2>
          <motion.p 
            className="text-zinc-400 text-base sm:text-lg max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Stop guessing why visitors aren't converting.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              className="glass-card-strong rounded-2xl p-6 sm:p-8 relative group cursor-pointer"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                delay: i * 0.15, 
                duration: 0.6, 
                ease: [0.4, 0, 0.2, 1]
              }}
              whileHover={{ 
                y: -12,
                transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
              }}
            >
              {/* Step Number */}
              <motion.div 
                className="absolute -top-4 -right-4 w-12 h-12 glass rounded-xl flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <span className="text-xs font-mono text-emerald-400">0{item.step}</span>
              </motion.div>

              {/* Icon */}
              <motion.div 
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-all duration-300"
                whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
                transition={{ duration: 0.4 }}
              >
                {item.icon}
              </motion.div>

              {/* Content */}
              <motion.h3 
                className="text-xl sm:text-2xl font-bold mb-3 text-white"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                {item.title}
              </motion.h3>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {item.description}
              </p>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              {/* Border Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
                   style={{ boxShadow: 'inset 0 0 30px rgba(16, 185, 129, 0.1)' }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { ArrowRight, Sparkles, Zap, Target } from 'lucide-react';

export function Hero() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useMotionValue(0);
  
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -rect.top / rect.height));
      scrollProgress.set(p);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [scrollProgress]);
  
  const y = useTransform(scrollProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleStartAudit = () => {
    router.push('/roast');
  };

  const features = [
    { icon: Sparkles, label: 'AI-Powered', color: 'from-purple-500 to-pink-500' },
    { icon: Zap, label: '60s Analysis', color: 'from-amber-500 to-orange-500' },
    { icon: Target, label: '10-Point', color: 'from-emerald-500 to-teal-500' },
  ];

  return (
    <section ref={containerRef} style={{ position: 'relative' }} className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A] to-[#0A0A0A]" />
        
        {/* Mobile Static Glow */}
        {isMobile && (
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[280px] h-[280px] rounded-full bg-emerald-500/10 blur-[80px]" />
        )}
        
        {/* Floating Orbs */}
        {!isMobile && (
          <>
            <motion.div 
              className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/20 to-transparent blur-[120px]"
              animate={{ 
                x: [0, 50, 0],
                y: [0, -30, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div 
              className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-emerald-500/15 to-transparent blur-[150px]"
              animate={{ 
                x: [0, -40, 0],
                y: [0, 40, 0],
                scale: [1, 1.15, 1]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />
            <motion.div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-emerald-500/10 to-transparent blur-[200px]"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
            />
          </>
        )}
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <motion.div 
        className="relative z-10 flex flex-col items-center text-center w-full max-w-4xl px-4 sm:px-6"
        style={{ y, opacity }}
      >
        {/* Feature Pills */}
        <motion.div 
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.label}
              className="glass-button rounded-full px-4 sm:px-5 py-2 flex items-center gap-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
            >
              <feature.icon className={`w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`} />
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-white font-semibold">
                {feature.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Headline */}
        <motion.div 
          className="mb-8 w-full"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tighter leading-[1.1] text-white">
            {isMobile ? (
              <>
                <span className="block">Stop</span>
                <span className="block text-zinc-500">Guessing.</span>
                <span className="block text-gradient mt-2">Start</span>
                <span className="block text-gradient">Converting.</span>
              </>
            ) : (
              <>
                <span className="block">Stop Guessing.</span>
                <span className="block text-gradient">Start Converting.</span>
              </>
            )}
          </h1>
        </motion.div>

        {/* Subheadline */}
        <motion.p 
          className="text-sm sm:text-base md:text-lg tracking-wide text-zinc-400 mb-10 max-w-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Your competitors already know their leaks. You're guessing.
          <span className="text-white font-medium"> Fix that in 60 seconds.</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div 
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <motion.button
            onClick={handleStartAudit}
            className="h-14 sm:h-16 px-10 sm:px-14 bg-white text-black font-bold uppercase tracking-widest text-sm sm:text-base rounded-2xl flex items-center justify-center gap-3 shadow-[0_8px_30px_rgba(255,255,255,0.15)]"
            whileHover={{ scale: 1.05, boxShadow: '0 12px 40px rgba(255,255,255,0.25)' }}
            whileTap={{ scale: 0.98 }}
          >
            Start Audit
            <ArrowRight className="w-5 h-5" />
          </motion.button>

          {/* Trust Badges */}
          <motion.div 
            className="flex items-center justify-center gap-x-3 text-[10px] sm:text-xs uppercase tracking-widest text-zinc-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <motion.span 
              className="flex items-center gap-1.5"
              whileHover={{ color: '#10b981' }}
            >
              <motion.span 
                className="w-2 h-2 bg-emerald-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-[10px] sm:text-xs uppercase tracking-widest">Instant Report</span>
            </motion.span>
            <span className="text-[10px] sm:text-xs text-zinc-600">•</span>
            <button
              onClick={() => router.push('/roast')}
              className="text-[10px] sm:text-xs uppercase tracking-widest hover:text-emerald-500 transition-colors"
            >
              Or Paste Text
            </button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-zinc-600 flex justify-center pt-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-2 bg-zinc-400 rounded-full"
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
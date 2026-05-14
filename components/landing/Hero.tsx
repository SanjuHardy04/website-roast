'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function Hero() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 150 };
  const parallaxX = useSpring(mouseX, springConfig);
  const parallaxY = useSpring(mouseY, springConfig);

  const text1X = useTransform(parallaxX, [-0.5, 0.5], [-8, 8]);
  const text1Y = useTransform(parallaxY, [-0.5, 0.5], [-4, 4]);
  const text2X = useTransform(parallaxX, [-0.5, 0.5], [-16, 16]);
  const text2Y = useTransform(parallaxY, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        mouseX.set((e.clientX - rect.left - rect.width / 2) / rect.width);
        mouseY.set((e.clientY - rect.top - rect.height / 2) / rect.height);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      router.push(`/roast?url=${encodeURIComponent(url)}`);
    } else {
      router.push('/roast');
    }
  };

  const features = [
    { icon: Zap, label: '60s Analysis', delay: 0 },
    { icon: Shield, label: 'AI-Powered', delay: 0.1 },
    { icon: TrendingUp, label: '10-Point Audit', delay: 0.2 },
  ];

  return (
    <section ref={containerRef} className="relative pt-20 pb-32 w-full min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-gradient-to-br from-emerald-500/20 to-transparent blur-[100px]"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          style={{ x: useTransform(parallaxX, [-1, 1], [-30, 30]), y: useTransform(parallaxY, [-1, 1], [-20, 20]) }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-gradient-to-br from-purple-500/10 to-transparent blur-[80px]"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          style={{ x: useTransform(parallaxX, [-1, 1], [-20, 20]), y: useTransform(parallaxY, [-1, 1], [-15, 15]) }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-emerald-500/5 to-transparent blur-[120px]"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-500/50 rounded-full"
            initial={{
              x: `${20 + i * 15}%`,
              y: `${30 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [`${30 + (i % 3) * 20}%`, `${20 + ((i + 1) % 4) * 15}%`],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Side decorations */}
      <motion.div
        className="absolute right-4 sm:right-12 top-24 sm:top-1/3 glass-card p-6 max-w-[220px] hidden sm:block"
        style={{ x: useTransform(parallaxX, [-1, 1], [-15, 15]), y: useTransform(parallaxY, [-1, 1], [-10, 10]) }}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <motion.span
          className="text-[10px] uppercase tracking-[0.2em] font-bold text-emerald-500 block mb-3"
          animate={{ textShadow: ['0 0 10px rgba(16,185,129,0.5)', '0 0 20px rgba(16,185,129,0.8)', '0 0 10px rgba(16,185,129,0.5)'] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Available 2024
        </motion.span>
        <p className="text-xs leading-relaxed opacity-70">
          We engineer audits that challenge the boundaries of contemporary conversion optimization through radical simplicity.
        </p>
      </motion.div>

      {/* Vertical side text */}
      <motion.div
        className="fixed left-4 lg:left-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 pointer-events-none z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1 }}
      >
        <span className="vertical-text">Defying drop-offs through Logic</span>
      </motion.div>

      {/* Main content */}
      <div className="relative z-20 flex flex-col items-center text-center select-none px-4">
        {/* Feature pills */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {features.map(({ icon: Icon, label, delay }) => (
            <motion.div
              key={label}
              className="glass-card px-4 py-2 flex items-center gap-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + delay }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(16,185,129,0.5)' }}
            >
              <Icon size={14} className="text-emerald-500" />
              <span className="text-[10px] uppercase tracking-widest font-semibold">{label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Main headline with parallax */}
        <div className="relative mb-8 perspective">
          <motion.div
            className="massive-text outline-text"
            style={{ x: text1X, y: text1Y }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            LOSING
          </motion.div>
          <motion.div
            className="massive-text mt-[-5vw] md:mt-[-40px] text-gradient"
            style={{ x: text2X, y: text2Y }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            MONEY
          </motion.div>
        </div>

        {/* Subheadline */}
        <motion.p
          className="text-xs tracking-widest uppercase opacity-60 mb-8 max-w-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.5 }}
        >
          Find out exactly why in 60 seconds. A brutal, 10-point AI conversion audit.
        </motion.p>

        {/* Form with glass effect */}
        <motion.form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-xl mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="relative w-full group">
            <Input
              type="url"
              placeholder="https://yourwebsite.com"
              className="w-full pr-12"
              glass
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <motion.div
              className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center opacity-0 group-focus-within:opacity-100 transition-opacity"
              initial={{ scale: 0 }}
              animate={{ scale: url ? 1 : 0 }}
            >
              <Zap size={14} className="text-emerald-500" />
            </motion.div>
          </div>
          <Button
            type="submit"
            size="lg"
            variant="glass"
            className="w-full sm:w-auto bg-gradient-to-r from-white to-zinc-200 text-black hover:from-zinc-200 hover:to-white group"
          >
            <span>Start Audit</span>
            <motion.span
              className="ml-2 inline-block"
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
            >
              <ArrowRight size={16} />
            </motion.span>
          </Button>
        </motion.form>

        {/* Trust badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-6 text-[10px] uppercase tracking-widest text-zinc-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            Instant Report
          </span>
          <span className="opacity-30 hidden sm:inline">/</span>
          <button
            type="button"
            onClick={() => router.push('/roast')}
            className="hover:text-white hover:opacity-100 transition-all duration-300 border-b border-transparent hover:border-white/50 pb-0.5"
          >
            Paste Text Instead
          </button>
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div
          className="w-[1px] h-8 bg-gradient-to-b from-white/50 to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
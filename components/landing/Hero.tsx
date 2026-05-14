'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, Zap, Target, MousePointerClick } from 'lucide-react';

export function Hero() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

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
    <section ref={containerRef} className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A] to-[#0A0A0A]" />
        
        {/* Floating Orbs with Enhanced Smooth Animation */}
        {!isMobile && (
          <>
            <motion.div 
              className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/20 to-transparent blur-[120px]"
              animate={{ 
                x: [0, 50, 0],
                y: [0, -30, 0],
                scale: [1, 1.1, 1],
                opacity: [0.4, 0.7, 0.4]
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity, 
                ease: 'easeInOut',
                times: [0, 0.5, 1]
              }}
            />
            <motion.div 
              className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-emerald-500/15 to-transparent blur-[150px]"
              animate={{ 
                x: [0, -40, 0],
                y: [0, 40, 0],
                scale: [1, 1.15, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity, 
                ease: 'easeInOut', 
                delay: 2,
                times: [0, 0.5, 1]
              }}
            />
            <motion.div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-emerald-500/10 to-transparent blur-[200px]"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: 'easeInOut', 
                delay: 4,
                times: [0, 0.5, 1]
              }}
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
        className="relative z-10 flex flex-col items-center text-center w-full max-w-3xl px-4 sm:px-6"
        style={{ y, opacity }}
      >
        {/* Feature Pills with Smooth Entrance */}
        <motion.div 
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.label}
              className="glass-button rounded-full px-4 sm:px-5 py-2 flex items-center gap-2 cursor-pointer"
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ 
                scale: 1.08, 
                y: -2,
                transition: { duration: 0.2, ease: 'easeOut' }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <feature.icon className={`w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`} />
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-white font-semibold">
                {feature.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Headline with Staggered Reveal */}
        <motion.div 
          className="mb-8 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] font-black uppercase tracking-tighter leading-[0.85] text-white">
            {isMobile ? (
              <>
                <motion.span 
                  className="block"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
                >
                  Losing
                </motion.span>
                <motion.span 
                  className="block text-gradient"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.65, ease: [0.4, 0, 0.2, 1] }}
                >
                  Money?
                </motion.span>
              </>
            ) : (
              <>
                <motion.span 
                  className="block"
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
                >
                  Losing
                </motion.span>
                <motion.span 
                  className="block text-gradient"
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.65, ease: [0.4, 0, 0.2, 1] }}
                >
                  Money
                </motion.span>
              </>
            )}
          </h1>
        </motion.div>

        {/* Subheadline with Fade In */}
        <motion.p 
          className="text-sm sm:text-base md:text-lg tracking-wide text-zinc-400 mb-10 max-w-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          Find out exactly why in 60 seconds.
          <span className="text-white font-medium"> A brutal, 10-point AI conversion audit.</span>
        </motion.p>

        {/* CTA Button with Enhanced Effects */}
        <motion.div 
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.button
            onClick={handleStartAudit}
            onHoverStart={() => setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
            className="relative h-14 sm:h-16 px-10 sm:px-14 bg-white text-black font-bold uppercase tracking-widest text-sm sm:text-base rounded-2xl flex items-center justify-center gap-3 overflow-hidden group"
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 20px 60px rgba(255,255,255,0.3), 0 0 100px rgba(16,185,129,0.3)'
            }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Button Glow Effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-transparent to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
            
            {/* Button Shimmer */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"
            />
            
            <motion.div
              animate={{ rotate: isHovering ? [0, -10, 10, 0] : 0 }}
              transition={{ duration: 0.4 }}
            >
              <MousePointerClick className="w-5 h-5" />
            </motion.div>
            
            <span className="relative z-10">Start Audit</span>
            
            <motion.div
              animate={{ x: isHovering ? [0, 5, 0] : 0 }}
              transition={{ duration: 1, repeat: Infinity }}
              className="relative z-10"
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.button>

          {/* Trust Badges with Smooth Transitions */}
          <motion.div 
            className="flex items-center gap-4 sm:gap-6 text-[10px] sm:text-xs uppercase tracking-widest text-zinc-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.5 }}
          >
            <motion.span 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05, color: '#10b981' }}
              transition={{ duration: 0.2 }}
            >
              <motion.span 
                className="w-2 h-2 bg-emerald-500 rounded-full"
                animate={{ 
                  scale: [1, 1.3, 1],
                  boxShadow: ['0 0 0 0 rgba(16,185,129,0.4)', '0 0 0 8px rgba(16,185,129,0)', '0 0 0 0 rgba(16,185,129,0.4)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Instant Report
            </motion.span>
            <span className="text-zinc-600">•</span>
            <motion.button
              onClick={() => router.push('/roast')}
              className="hover:text-emerald-500 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Or Paste Text
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator with Smooth Animation */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-zinc-600 flex justify-center pt-2 cursor-pointer"
          animate={{ 
            y: [0, 5, 0],
            borderColor: ['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.8)', 'rgba(255,255,255,0.4)']
          }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          whileHover={{ scale: 1.1, borderColor: 'rgba(16,185,129,0.6)' }}
        >
          <motion.div
            className="w-1 h-2 bg-zinc-400 rounded-full"
            animate={{ 
              y: [0, 12, 0], 
              opacity: [1, 0.3, 1],
              height: [8, 4, 8]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
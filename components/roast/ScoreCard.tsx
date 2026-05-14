'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { DimensionScore } from '@/types/roast';
import { cn } from '@/lib/utils';

interface ScoreCardProps {
  score: DimensionScore;
  index: number;
}

export function ScoreCard({ score, index }: ScoreCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [width, setWidth] = useState(0);
  const [displayNumber, setDisplayNumber] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    const delay = index * 150;
    const duration = 1200;
    const steps = 30;
    const stepTime = duration / steps;

    const timeout = setTimeout(() => {
      setWidth(score.score * 10);

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        setDisplayNumber(Math.round((score.score * currentStep) / steps));
        if (currentStep >= steps) {
          clearInterval(timer);
          setDisplayNumber(score.score);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isInView, score.score, index]);

  const getScoreConfig = (scoreValue: number) => {
    if (scoreValue >= 7) {
      return {
        color: 'emerald',
        gradient: 'from-emerald-500/20 to-emerald-500/5',
        glow: 'rgba(16, 185, 129, 0.3)',
        border: 'border-emerald-500/30',
        textColor: 'text-emerald-400',
        barGradient: 'from-emerald-500 to-emerald-400',
      };
    } else if (scoreValue >= 5) {
      return {
        color: 'amber',
        gradient: 'from-amber-500/20 to-amber-500/5',
        glow: 'rgba(245, 158, 11, 0.3)',
        border: 'border-amber-500/30',
        textColor: 'text-amber-400',
        barGradient: 'from-amber-500 to-amber-400',
      };
    }
    return {
      color: 'red',
      gradient: 'from-red-500/20 to-red-500/5',
      glow: 'rgba(239, 68, 68, 0.3)',
      border: 'border-red-500/30',
      textColor: 'text-red-400',
      barGradient: 'from-red-500 to-red-400',
    };
  };

  const config = getScoreConfig(score.score);

  return (
    <motion.div
      ref={ref}
      className={`
        relative p-6 rounded-2xl overflow-hidden
        bg-gradient-to-br ${config.gradient}
        border ${config.border}
        transition-all duration-500 cursor-pointer
        ${isHovered ? 'shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_80px_rgba(16,185,129,0.15)] scale-[1.02]' : 'shadow-lg'}
      `}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
    >
      {/* Glass overlay effect */}
      <div className={`
        absolute inset-0 bg-gradient-to-br from-white/5 to-transparent
        opacity-0 transition-opacity duration-500
        ${isHovered ? 'opacity-100' : ''}
      `} />
      
      {/* Top highlight */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-5">
          <motion.div
            className="flex items-center gap-3"
            initial={{ x: -20, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <div className={`
              w-12 h-12 rounded-xl flex items-center justify-center text-xl
              glass-card border-${config.color}-500/20
              ${isHovered ? 'scale-110 shadow-lg' : ''}
              transition-all duration-300
            `}>
              {score.icon}
            </div>
            <h3 className="text-lg font-bold text-white">{score.name}</h3>
          </motion.div>
          
          <motion.div
            className={`
              font-mono font-bold text-3xl ${config.textColor}
              ${isHovered ? 'scale-110' : ''}
              transition-transform duration-300
            `}
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 200 }}
          >
            {displayNumber}/10
          </motion.div>
        </div>

        {/* Animated Progress Bar */}
        <div className="relative h-2 bg-[rgba(255,255,255,0.1)] rounded-full mb-5 overflow-hidden">
          <motion.div
            className={`
              absolute inset-y-0 left-0 rounded-full
              bg-gradient-to-r ${config.barGradient}
              shadow-[0_0_20px_${config.glow}]
            `}
            initial={{ width: '0%' }}
            animate={{ width: `${width}%` }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 + index * 0.1 }}
          >
            {/* Shimmer effect on bar */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1.5 + index * 0.1 }}
            />
          </motion.div>
          
          {/* Glow effect at the end */}
          <motion.div
            className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-${config.color}-400 shadow-[0_0_20px_${config.glow}]`}
            initial={{ left: '0%', opacity: 0 }}
            animate={{
              left: `${width}%`,
              opacity: isInView ? 1 : 0,
              x: '-50%',
            }}
            transition={{ duration: 1.2, delay: 0.5 + index * 0.1 }}
          />
        </div>

        {/* Description */}
        <motion.p
          className="text-zinc-300 leading-relaxed text-sm mb-5"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 + index * 0.1 }}
        >
          {score.reason}
        </motion.p>

        {/* Suggestion box */}
        {score.rewrite && (
          <motion.div
            className={`
              p-4 rounded-xl
              bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
              ${isHovered ? 'bg-[rgba(255,255,255,0.08)] border-[rgba(255,255,255,0.15)]' : ''}
              transition-all duration-300
            `}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.7 + index * 0.1 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <motion.div
                className="w-2 h-2 rounded-full bg-emerald-500"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Suggested Fix</p>
            </div>
            <p className="text-sm font-medium text-white/90">{score.rewrite}</p>
          </motion.div>
        )}
      </div>

      {/* Corner decoration */}
      <motion.div
        className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${config.gradient} blur-[40px] opacity-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : ''}`}
        animate={{ scale: isHovered ? [1, 1.2, 1] : 1 }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.div>
  );
}
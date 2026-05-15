'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { DimensionScore } from '@/types/roast';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, string> = {
  search: '🔍',
  diamond: '💎',
  target: '🎯',
  shield: '🛡️',
  star: '⭐',
  lock: '🔒',
  book: '📖',
  clock: '⏰',
  rocket: '🚀',
  mobile: '📱',
};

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
        relative p-4 sm:p-5 rounded-xl overflow-hidden
        bg-[rgba(0,0,0,0.3)] backdrop-blur-[20px]
        border ${config.border}
        transition-all duration-500 cursor-pointer
        ${isHovered ? 'shadow-[0_0_30px_rgba(16,185,129,0.2),0_8px_32px_rgba(0,0,0,0.5)] scale-[1.02]' : 'shadow-lg'}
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
        <div className="flex justify-between items-start mb-3 sm:mb-4">
          <motion.div
            className="flex items-center gap-2 sm:gap-3"
            initial={{ x: -20, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <div className={`
              w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center text-lg sm:text-xl
              glass-card border-${config.color}-500/20
              ${isHovered ? 'scale-110 shadow-lg' : ''}
              transition-all duration-300
            `}>
              {ICON_MAP[score.icon] || score.icon}
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white">{score.name}</h3>
          </motion.div>
          
          <motion.div
            className={`
              font-mono font-bold text-xl sm:text-2xl ${config.textColor}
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
        <div className="relative h-1.5 sm:h-2 bg-[rgba(255,255,255,0.1)] rounded-full mb-3 sm:mb-4 overflow-hidden">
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
            className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-${config.color}-400 shadow-[0_0_20px_${config.glow}]`}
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
          className="text-zinc-300 leading-relaxed text-xs sm:text-sm mb-3 sm:mb-4"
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
              p-3 sm:p-4 rounded-lg
              bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
              ${isHovered ? 'bg-[rgba(255,255,255,0.08)] border-[rgba(255,255,255,0.15)]' : ''}
              transition-all duration-300
            `}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.7 + index * 0.1 }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <p className="text-[9px] sm:text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Suggested Fix</p>
            </div>
            <p className="text-xs sm:text-sm font-medium text-white/90">{score.rewrite}</p>
          </motion.div>
        )}
      </div>

      {/* Corner decoration */}
      <motion.div
        className={`absolute -bottom-4 -right-4 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${config.gradient} blur-[30px] sm:blur-[40px] opacity-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : ''}`}
        animate={{ scale: isHovered ? [1, 1.2, 1] : 1 }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.div>
  );
}
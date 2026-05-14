'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface ScoreRingProps {
  score: number;
}

export function ScoreRing({ score }: ScoreRingProps) {
  const [offset, setOffset] = useState(283);
  const [displayScore, setDisplayScore] = useState(0);
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const ease = 1 - Math.pow(1 - progress, 4);
      setDisplayScore(score * ease);

      if (currentStep >= steps) {
        clearInterval(timer);
        setDisplayScore(score);
        setIsAnimated(true);
      }
    }, stepTime);

    setTimeout(() => {
      const circumference = 283;
      const progressOffset = circumference - (score / 10) * circumference;
      setOffset(progressOffset);
    }, 100);

    return () => clearInterval(timer);
  }, [score]);

  const getScoreConfig = (scoreValue: number) => {
    if (scoreValue >= 7) {
      return {
        color: '#22C55E',
        gradient: 'from-green-500 to-green-400',
        glow: 'rgba(34, 197, 94, 0.4)',
        label: 'Good',
      };
    } else if (scoreValue >= 5) {
      return {
        color: '#F59E0B',
        gradient: 'from-amber-500 to-amber-400',
        glow: 'rgba(245, 158, 11, 0.4)',
        label: 'Needs Work',
      };
    }
    return {
      color: '#FF4D4D',
      gradient: 'from-red-500 to-red-400',
      glow: 'rgba(239, 68, 68, 0.4)',
      label: 'Critical',
    };
  };

  const config = getScoreConfig(score);

  return (
    <div className="relative w-52 h-52 mx-auto flex items-center justify-center">
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={isAnimated ? {
          boxShadow: [
            `0 0 30px ${config.glow}`,
            `0 0 60px ${config.glow}`,
            `0 0 30px ${config.glow}`,
          ],
        } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Glass background */}
      <div className="absolute inset-2 rounded-full glass" />

      {/* SVG Ring */}
      <svg className="w-full h-full transform -rotate-90 relative z-10" viewBox="0 0 100 100">
        {/* Background track */}
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="4"
        />

        {/* Progress ring */}
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={`url(#gradient-${score})`}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="264"
          strokeDashoffset={offset}
          className="transition-all duration-[2000ms] ease-out"
          style={{
            filter: `drop-shadow(0 0 10px ${config.glow})`,
          }}
        />

        {/* Gradient definition */}
        <defs>
          <linearGradient id={`gradient-${score}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={config.color} stopOpacity="1" />
            <stop offset="100%" stopColor={config.color} stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Glow dot at the end of progress */}
        {isAnimated && (
          <motion.circle
            cx={50 + 42 * Math.cos((offset / 264) * 2 * Math.PI - Math.PI / 2)}
            cy={50 + 42 * Math.sin((offset / 264) * 2 * Math.PI - Math.PI / 2)}
            r="4"
            fill={config.color}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, type: 'spring' }}
            style={{
              filter: `drop-shadow(0 0 15px ${config.glow})`,
            }}
          />
        )}
      </svg>

      {/* Score display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
        <motion.span
          className="text-5xl font-bold text-white tracking-tighter"
          style={{ color: config.color }}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
        >
          {displayScore.toFixed(1)}
        </motion.span>
        <motion.span
          className="text-[10px] uppercase font-bold tracking-widest mt-1"
          style={{ color: 'rgba(255,255,255,0.5)' }}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 0.5 }}
          transition={{ delay: 0.7 }}
        >
          Score
        </motion.span>

        {/* Status label */}
        <motion.div
          className={`
            absolute -bottom-1 px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-bold
            bg-gradient-to-r ${config.gradient} text-black
          `}
          initial={{ scale: 0 }}
          animate={isAnimated ? { scale: 1 } : {}}
          transition={{ delay: 1.8, type: 'spring', stiffness: 200 }}
        >
          {config.label}
        </motion.div>
      </div>

      {/* Pulsing ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2"
        style={{ borderColor: `${config.color}20` }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.1, 0.3],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </div>
  );
}
'use client';

import { useEffect, useState } from 'react';

interface ScoreRingProps {
  score: number; // 0-10
}

export function ScoreRing({ score }: ScoreRingProps) {
  const [offset, setOffset] = useState(283); // 2 * pi * r (45) approx = 283
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    // Animate score counter
    const duration = 1500; // ms
    const steps = 60;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      // easeOutQuart
      const ease = 1 - Math.pow(1 - progress, 4);
      setDisplayScore(score * ease);

      if (currentStep >= steps) {
        clearInterval(timer);
        setDisplayScore(score);
      }
    }, stepTime);

    // Animate ring
    setTimeout(() => {
      const circumference = 283;
      const progressOffset = circumference - (score / 10) * circumference;
      setOffset(progressOffset);
    }, 100);

    return () => clearInterval(timer);
  }, [score]);

  let color = '#FF4D4D'; // red
  if (score >= 7) color = '#22C55E'; // green
  else if (score >= 5) color = '#F59E0B'; // amber

  return (
    <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90 pointer-events-none" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" stroke="#1E1E24" strokeWidth="6" />
        <circle 
          cx="50" 
          cy="50" 
          r="45" 
          fill="none" 
          stroke={color} 
          strokeWidth="6" 
          strokeLinecap="round"
          strokeDasharray="283" 
          strokeDashoffset={offset} 
          className="transition-all duration-[1500ms] ease-out" 
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-6xl font-display font-bold text-white tracking-tighter" style={{ color }}>
          {displayScore.toFixed(1)}
        </span>
        <span className="text-xs text-zinc-500 uppercase font-bold tracking-widest mt-2">Score</span>
      </div>
    </div>
  );
}

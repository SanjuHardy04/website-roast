'use client';

import { useState, useEffect } from 'react';
import { DimensionScore } from '@/types/roast';
import { cn } from '@/lib/utils';

interface ScoreCardProps {
  score: DimensionScore;
  index: number;
}

export function ScoreCard({ score, index }: ScoreCardProps) {
  const [width, setWidth] = useState(0);
  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    // Delay start based on index
    const delay = index * 100 + 500;
    
    // Animate width
    const timeout = setTimeout(() => {
      setWidth(score.score * 10); // percentage
    }, delay);

    // Animate number
    const duration = 1000;
    const steps = 20;
    const stepTime = duration / steps;
    let currentStep = 0;
    
    const countTimeout = setTimeout(() => {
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

    return () => {
      clearTimeout(timeout);
      clearTimeout(countTimeout);
    };
  }, [score.score, index]);

  let colorClass = 'bg-accent text-accent';
  let borderClass = 'border-l-accent';
  
  if (score.score >= 7) {
    colorClass = 'bg-green-500 text-green-500';
    borderClass = 'border-l-green-500';
  } else if (score.score >= 5) {
    colorClass = 'bg-amber-500 text-amber-500';
    borderClass = 'border-l-amber-500';
  }

  return (
    <div className={`score-card-enter stagger-${index + 1 > 10 ? 10 : index + 1} bg-surface border border-border rounded-xl p-6 relative overflow-hidden`}>
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-background border border-zinc-800 flex items-center justify-center text-lg">
            {score.icon}
          </div>
          <h3 className="text-xl font-bold text-white">{score.name}</h3>
        </div>
        <div className={`font-mono font-bold text-2xl ${colorClass.split(' ')[1]}`}>
          {displayNumber}/10
        </div>
      </div>

      <div className="w-full h-1.5 bg-background rounded-full mb-5 overflow-hidden relative z-10">
        <div 
          className={`h-full ${colorClass.split(' ')[0]} transition-all duration-1000 ease-out`} 
          style={{ width: `${width}%` }}
        ></div>
      </div>

      <div className="space-y-4 relative z-10">
        <p className="text-zinc-300 leading-relaxed text-sm">{score.reason}</p>
        
        {score.rewrite && (
          <div className={`mt-4 p-4 rounded-md suggestion-box ${borderClass}`}>
            <p className="text-xs font-bold text-zinc-400 mb-1 uppercase tracking-wider">💡 Suggested fix:</p>
            <p className="text-sm font-medium text-white">{score.rewrite}</p>
          </div>
        )}
      </div>
    </div>
  );
}

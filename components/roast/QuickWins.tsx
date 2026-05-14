import { QuickWin } from '@/types/roast';
import { cn } from '@/lib/utils';

export function QuickWins({ wins }: { wins: QuickWin[] }) {
  if (!wins || wins.length === 0) return null;

  return (
    <div className="bg-surface border border-border rounded-xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-2xl">⚡</span>
        <h3 className="text-2xl font-display font-medium text-white">3 Quick Wins</h3>
      </div>
      
      <p className="text-zinc-400 text-sm mb-6 pb-6 border-b border-zinc-800">
        Make these changes today before you run any more traffic.
      </p>

      <div className="space-y-4">
        {wins.sort((a, b) => a.rank - b.rank).map((win, i) => (
          <div key={i} className="flex gap-4 items-start p-4 bg-background rounded-lg border border-zinc-800/50">
            <div className="flex flex-col items-center gap-1 mt-0.5">
              <span className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400 border border-zinc-700">
                {win.rank}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm text-zinc-200 font-medium mb-2">{win.fix}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-500">Impact:</span>
                <span className={cn(
                  "text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-sm",
                  {
                    'bg-red-950/50 text-red-500 border border-red-900': win.impact === 'high',
                    'bg-amber-950/50 text-amber-500 border border-amber-900': win.impact === 'medium',
                    'bg-zinc-800 text-zinc-400 border border-zinc-700': win.impact === 'low'
                  }
                )}>
                  {win.impact}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

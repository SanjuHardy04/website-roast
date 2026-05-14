import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function SamplePreview() {
  return (
    <section className="py-24 overflow-hidden relative">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="text-center md:text-left mb-16 relative z-10 border-b border-[rgba(255,255,255,0.15)] pb-8">
          <h2 className="text-4xl font-bold uppercase tracking-tighter mb-4 text-white">Data Extraction</h2>
          <p className="text-[10px] uppercase tracking-widest text-zinc-400">Clinical breakdown of your structural psychology.</p>
        </div>

        <div className="max-w-5xl mx-auto relative group flex justify-center md:justify-end">
          {/* Faux Report UI */}
          <div className="w-full md:w-3/4 bg-transparent border border-[rgba(255,255,255,0.15)] rounded-none p-6 md:p-10 overflow-hidden relative" style={{ maxHeight: '500px' }}>
            
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12 border-b border-[rgba(255,255,255,0.15)] pb-12">
              <div className="relative w-32 h-32 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="283" strokeDashoffset="125" className="transition-all duration-1000" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-white tracking-tighter">5.6</span>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mt-1">Score</span>
                </div>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 text-white">Structural Integrity Compromised</h3>
                <p className="text-sm text-zinc-400 uppercase tracking-widest leading-relaxed">Your value proposition is hidden behind technical jargon.</p>
              </div>
            </div>

            <div className="space-y-4 relative">
              <div className="bg-transparent border border-[rgba(255,255,255,0.15)] rounded-none p-5">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-4"><span className="text-xs uppercase tracking-widest font-bold">Headline Clarity</span></div>
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-widest border border-[rgba(255,255,255,0.15)] px-2 py-1">4.0 / 10</span>
                </div>
                <div className="w-full h-[1px] bg-[rgba(255,255,255,0.1)] mb-4"><div className="h-full bg-white animate-[pulse_2s_ease-in-out_infinite] w-2/5"></div></div>
                <p className="text-xs text-zinc-400 uppercase tracking-widest leading-loose">"Next-gen scalable synergy" provides no structural value.</p>
              </div>
              
              <div className="bg-transparent border border-[rgba(255,255,255,0.15)] rounded-none p-5">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-4"><span className="text-xs uppercase tracking-widest font-bold">CTA Strength</span></div>
                  <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-widest border border-emerald-500/30 px-2 py-1">8.0 / 10</span>
                </div>
                <div className="w-full h-[1px] bg-[rgba(255,255,255,0.1)] mb-4"><div className="h-full bg-emerald-500 w-4/5"></div></div>
                <p className="text-xs text-zinc-400 uppercase tracking-widest leading-loose">Primary node is highly visible and definitive.</p>
              </div>
              
              {/* Blur gradient overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0A0A0A] to-transparent flex items-end justify-center pb-8 border-[rgba(255,255,255,0.15)]">
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-12 z-20">
            <Link href="/sample">
              <Button size="lg" className="bg-white text-black hover:bg-zinc-200 font-bold px-8 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                View Interactive Node
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

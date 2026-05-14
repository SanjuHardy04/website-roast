import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full mt-auto pt-12 pb-12 bg-[#0A0A0A]">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="stat-line mb-6"></div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div className="flex flex-wrap gap-12 md:gap-24">
            <div className="flex flex-col">
              <span className="text-2xl font-bold italic">200+</span>
              <span className="text-[10px] uppercase tracking-widest opacity-40">Founders</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold">5.4</span>
              <span className="text-[10px] uppercase tracking-widest opacity-40">Avg Score</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold italic">3m</span>
              <span className="text-[10px] uppercase tracking-widest opacity-40">Max Read Time</span>
            </div>
          </div>
          <div className="text-left md:text-right flex flex-col items-start md:items-end gap-2 md:gap-0">
             <div className="flex gap-4 mb-2 md:mb-1">
               <Link href="/sample" className="text-[10px] uppercase tracking-widest hover:opacity-50 transition-opacity">Sample</Link>
               <Link href="/privacy" className="text-[10px] uppercase tracking-widest hover:opacity-50 transition-opacity">Privacy</Link>
               <Link href="/terms" className="text-[10px] uppercase tracking-widest hover:opacity-50 transition-opacity">Terms</Link>
            </div>
            <span className="text-[10px] opacity-40">©{new Date().getFullYear()} ROAST MY PAGE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

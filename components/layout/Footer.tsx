import Link from 'next/link';

const stats = [
  { value: '200+', label: 'Founders' },
  { value: '5.4', label: 'Avg Score' },
  { value: '3m', label: 'Max Read Time' },
];

export function Footer() {
  return (
    <footer className="w-full mt-auto pt-10 pb-10 bg-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <div className="h-px bg-white/10 mb-6" />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 sm:gap-0">
          <div className="flex flex-wrap gap-6 sm:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold text-white">{stat.value}</span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-4 sm:gap-6 text-[10px] uppercase tracking-widest text-zinc-500">
            <Link href="/sample" className="hover:text-emerald-500">Sample</Link>
            <Link href="/privacy" className="hover:text-emerald-500">Privacy</Link>
            <Link href="/terms" className="hover:text-emerald-500">Terms</Link>
          </div>
        </div>

        <div className="text-center mt-8">
          <span className="text-[10px] text-zinc-600">©{new Date().getFullYear()} ROAST MY PAGE</span>
        </div>
      </div>
    </footer>
  );
}
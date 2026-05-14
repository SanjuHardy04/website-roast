import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#0A0A0A]/80 border-b border-[rgba(255,255,255,0.15)]">
      <div className="container mx-auto px-4 lg:px-12 h-20 flex flex-col sm:flex-row items-center justify-between gap-4 py-4 sm:py-0">
        <Link href="/" className="flex flex-col items-center sm:items-start group">
          <span className="text-xl font-bold tracking-tighter group-hover:opacity-80 transition-opacity">ROAST MY PAGE™</span>
          <span className="text-[10px] uppercase tracking-widest opacity-40">Conversion Audit / Toolkit</span>
        </Link>
        <nav className="flex items-center gap-6 sm:gap-12 text-[10px] uppercase tracking-widest font-semibold pt-2">
          <Link href="/sample" className="hover:opacity-50 transition-opacity">Sample</Link>
          <Link href="/#how-it-works" className="hover:opacity-50 transition-opacity hidden md:inline">Philosophy</Link>
          <Link href="/roast" className="hover:opacity-50 transition-opacity text-emerald-500 font-bold">Get Your Roast</Link>
        </nav>
      </div>
    </header>
  );
}

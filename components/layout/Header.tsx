'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className={`sticky top-0 z-40 w-full ${isScrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10' : 'bg-[#0A0A0A]'}`}>
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white">ROAST MY PAGE™</span>
            <span className="text-[9px] uppercase tracking-widest text-zinc-500">Conversion Audit</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-widest">
            <Link href="/sample" className="text-zinc-400 hover:text-white">Sample</Link>
            <Link href="/#how-it-works" className="text-zinc-400 hover:text-white">Philosophy</Link>
            <Link href="/roast" className="text-emerald-500 font-bold">Get Your Roast</Link>
          </nav>

          <button
            className="md:hidden p-2 rounded-lg bg-white/5"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {isMobileMenuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 md:hidden bg-[#0A0A0A]/98 backdrop-blur-md flex flex-col items-center justify-center">
          <nav className="flex flex-col items-center gap-6">
            <Link
              href="/sample"
              className="text-xl font-bold uppercase tracking-widest text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sample
            </Link>
            <Link
              href="/#how-it-works"
              className="text-xl font-bold uppercase tracking-widest text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Philosophy
            </Link>
            <Link
              href="/roast"
              className="text-xl font-bold uppercase tracking-widest text-emerald-500"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Your Roast
            </Link>
          </nav>
          <button
            className="absolute bottom-12 text-[10px] uppercase tracking-widest text-zinc-500"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Tap to close
          </button>
          <button
            className="absolute inset-0 -z-10"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
          />
        </div>
      )}
    </>
  );
}
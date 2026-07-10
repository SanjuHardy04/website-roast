'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';

import Image from 'next/image';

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
      <motion.header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/10 shadow-lg' 
            : 'bg-[#0A0A0A]/80 backdrop-blur-md'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-white/10 bg-black flex-shrink-0">
              <Image 
                src="/logo.png" 
                alt="RoastMyPage Logo" 
                fill 
                sizes="40px"
                priority
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <motion.span 
                className="text-lg font-bold tracking-tight text-white"
                whileHover={{ scale: 1.02 }}
              >
                ROAST MY PAGE™
              </motion.span>
              <span className="text-[9px] uppercase tracking-widest text-zinc-500 group-hover:text-emerald-500 transition-colors">
                Conversion Audit
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-widest">
            <NavLink href="/sample">Sample Report</NavLink>
            <NavLink href="/#how-it-works">Philosophy</NavLink>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/roast" className="px-5 py-2 bg-emerald-500 text-black font-bold rounded-full hover:bg-emerald-400 transition-colors">
                Get Your Roast
              </Link>
            </motion.div>
          </nav>

          <motion.button
            className="md:hidden p-2.5 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.15)]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
            whileHover={{ boxShadow: '0 0 30px rgba(16,185,129,0.25)' }}
            aria-label="Toggle menu"
          >
            <motion.svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isMobileMenuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </motion.svg>
          </motion.button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-30 md:hidden bg-[#0A0A0A]/98 backdrop-blur-xl flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-emerald-500/10 rounded-full blur-[60px]" />
              <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-emerald-500/10 rounded-full blur-[60px]" />
            </motion.div>
            
            <nav className="relative z-10 flex flex-col items-center gap-6">
              {[
                { href: '/sample', label: 'Sample Report', delay: 0 },
                { href: '/#how-it-works', label: 'Philosophy', delay: 0.1 },
                { href: '/roast', label: 'Get Your Roast', delay: 0.2, accent: true },
              ].map((item) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: item.delay, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      className={`relative text-xl font-bold uppercase tracking-widest px-6 py-3 rounded-2xl transition-all duration-300 ${
                        item.accent 
                          ? 'text-emerald-400' 
                          : isActive ? 'text-emerald-400' : 'text-white hover:text-emerald-500'
                      } ${
                        isActive ? 'bg-emerald-500/10 shadow-[0_0_25px_rgba(16,185,129,0.2)]' : ''
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          className="absolute inset-0 rounded-2xl border border-emerald-500/30"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            
            <motion.button
              className="absolute bottom-16 text-[10px] uppercase tracking-widest text-zinc-500 px-5 py-2.5 rounded-full bg-white/5 border border-white/10"
              onClick={() => setIsMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Tap to close
            </motion.button>
            
            <motion.button
              className="absolute inset-0 -z-10"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const isActive = pathname === href || (href.startsWith('/#') && pathname === '/');
  
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link 
        href={href} 
        className={`relative text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl transition-all duration-300 ${
          isActive 
            ? 'text-emerald-400 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.15)]' 
            : 'text-zinc-400 hover:text-white'
        }`}
      >
        {children}
        {isActive && (
          <motion.span
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-500 rounded-full"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </Link>
    </motion.div>
  );
}
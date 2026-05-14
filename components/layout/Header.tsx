'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';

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
        className={`sticky top-0 z-40 w-full transition-all duration-500 ease-out ${
          isScrolled 
            ? 'glass-intense border-b border-white/10 backdrop-blur-xl' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex flex-col group">
            <motion.span 
              className="text-lg font-bold tracking-tight text-white"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              ROAST MY PAGE™
            </motion.span>
            <motion.span 
              className="text-[9px] uppercase tracking-widest text-zinc-500 group-hover:text-emerald-500 transition-colors duration-300"
            >
              Conversion Audit
            </motion.span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-widest">
            <NavLink href="/sample">Sample</NavLink>
            <NavLink href="/#how-it-works">Philosophy</NavLink>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/roast" className="px-5 py-2 bg-white text-black font-bold rounded-full hover:bg-emerald-400 transition-colors duration-300">
                Get Your Roast
              </Link>
            </motion.div>
          </nav>

          <motion.button
            className="md:hidden p-2 rounded-full glass"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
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
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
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
            className="fixed inset-0 z-30 md:hidden glass-intense flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div className="absolute inset-0 overflow-hidden">
              <motion.div 
                className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div 
                className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ duration: 4, repeat: Infinity, delay: 2 }}
              />
            </motion.div>
            
            <nav className="relative z-10 flex flex-col items-center gap-8">
              {[
                { href: '/sample', label: 'Sample', delay: 0 },
                { href: '/#how-it-works', label: 'Philosophy', delay: 0.1 },
                { href: '/roast', label: 'Get Your Roast', delay: 0.2, accent: true },
              ].map((item) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: item.delay, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                >
                  <Link
                    href={item.href}
                    className={`text-2xl font-bold uppercase tracking-widest ${
                      item.accent 
                        ? 'text-emerald-500' 
                        : 'text-white hover:text-emerald-500'
                    } transition-colors duration-300`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            
            <motion.button
              className="absolute bottom-12 text-[10px] uppercase tracking-widest text-zinc-500 glass-button px-6 py-3 rounded-full"
              onClick={() => setIsMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              whileTap={{ scale: 0.95 }}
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
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <Link href={href} className="relative text-zinc-400 hover:text-white transition-colors duration-300 group">
        {children}
        <motion.span 
          className="absolute -bottom-1 left-0 w-0 h-[2px] bg-emerald-500 group-hover:w-full transition-all duration-300 ease-out"
        />
      </Link>
    </motion.div>
  );
}
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/sample', label: 'Sample' },
  { href: '/#how-it-works', label: 'Philosophy' },
  { href: '/roast', label: 'Get Your Roast', accent: true },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`
          sticky top-0 z-40 w-full transition-all duration-500
          ${isScrolled
            ? 'glass-blur bg-[#0A0A0A]/70 border-b border-[rgba(255,255,255,0.1)]'
            : 'bg-transparent'
          }
        `}
      >
        <div className="container mx-auto px-4 lg:px-12 h-20 flex items-center justify-between">
          <Link href="/" className="group relative flex flex-col items-center sm:items-start">
            <motion.span
              className="text-xl font-bold tracking-tighter transition-all duration-300"
              whileHover={{ textShadow: '0 0 20px rgba(16, 185, 129, 0.5)' }}
            >
              ROAST MY PAGE™
            </motion.span>
            <span className="text-[10px] uppercase tracking-widest opacity-40 group-hover:opacity-60 transition-opacity">
              Conversion Audit / Toolkit
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 lg:gap-12 text-[10px] uppercase tracking-widest font-semibold">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={link.href}
                  className={`
                    relative group py-2 transition-all duration-300
                    ${link.accent ? 'text-emerald-500 font-bold' : 'text-zinc-400 hover:text-white'}
                  `}
                >
                  {link.label}
                  <span className={`
                    absolute bottom-0 left-0 w-0 h-[1px] bg-current transition-all duration-300
                    group-hover:w-full
                    ${link.accent ? 'bg-emerald-500' : ''}
                  `} />
                </Link>
              </motion.div>
            ))}
          </nav>

          <button
            className="md:hidden glass-button p-3 rounded-xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <motion.div
              animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.div>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 md:hidden glass-blur bg-[#0A0A0A]/95 flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={`
                      text-2xl font-bold uppercase tracking-widest transition-all duration-300
                      ${link.accent
                        ? 'text-emerald-500 hover:text-emerald-400'
                        : 'text-white hover:text-emerald-500'
                      }
                    `}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-12 text-[10px] uppercase tracking-widest text-zinc-500"
            >
              Tap anywhere to close
            </motion.div>

            <button
              className="absolute inset-0 w-full h-full -z-10"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
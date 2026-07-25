'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#why' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Financing', href: '#financing' },
  { label: 'Contact', href: '#estimate' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'glass shadow-premium border-b border-white/20'
            : 'bg-transparent'
        )}
      >
        <nav className="container-narrow mx-auto flex items-center justify-between px-5 py-4 lg:px-8">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-navy shadow-premium transition-transform group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 text-orange"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 11l9-7 9 7" />
                <path d="M5 10v10h14V10" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={cn(
                  'font-display text-lg font-extrabold tracking-tight transition-colors',
                  scrolled ? 'text-navy' : 'text-navy'
                )}
              >
                Summit Peak
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange">
                Roofing
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'relative rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  scrolled
                    ? 'text-navy/70 hover:text-navy'
                    : 'text-navy/80 hover:text-navy'
                )}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + phone */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:+12145550199"
              className="flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-orange"
            >
              <Phone className="h-4 w-4" />
              (214) 555-0199
            </a>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-orange px-6 text-sm font-semibold text-white shadow-glow transition-all hover:scale-105 hover:bg-orange/90"
            >
              <a href="#estimate">
                Free Estimate
                <ChevronRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy/5 text-navy lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-navy/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 z-50 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-premium-lg lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4">
                <span className="font-display text-lg font-bold text-navy">Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy/5 text-navy"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-5">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-navy transition-colors hover:bg-light-gray"
                  >
                    {link.label}
                    <ChevronRight className="h-4 w-4 text-navy/30" />
                  </motion.a>
                ))}
              </div>
              <div className="border-t border-navy/10 p-5">
                <a
                  href="tel:+12145550199"
                  className="mb-3 flex items-center justify-center gap-2 rounded-xl border border-navy/15 py-3 text-sm font-semibold text-navy"
                >
                  <Phone className="h-4 w-4" />
                  (214) 555-0199
                </a>
                <Button
                  asChild
                  className="w-full rounded-xl bg-orange py-3 text-sm font-semibold text-white shadow-glow"
                >
                  <a href="#estimate" onClick={() => setMobileOpen(false)}>
                    Get Free Estimate
                  </a>
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

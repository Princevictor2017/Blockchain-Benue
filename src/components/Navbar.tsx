import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '../data/siteConfig';
import { AppPage, useRouter } from './RouterContext';
import { ScrollProgressBar } from './ThemeToggle';

const NAV_LINKS: { label: string; page: AppPage }[] = [
  { label: 'About', page: 'about' },
  { label: 'Ecosystem', page: 'ecosystem' },
  { label: 'Community', page: 'community' },
  { label: 'Events', page: 'events' },
  { label: 'Opportunities', page: 'opportunities' },
  { label: 'Contact', page: 'contact' },
];

export function Navbar() {
  const { page, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDarkHeroTop = page === 'home' || page === 'ecosystem' || page === 'opportunities';
  const useLightText = isDarkHeroTop && !scrolled;

  const handleNav = (target: AppPage) => {
    setMobileOpen(false);
    navigate(target);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 dark:bg-black/92 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 shadow-sm text-neutral-950 dark:text-white'
          : useLightText
          ? 'bg-black/70 backdrop-blur-md border-b border-white/10 text-white'
          : 'bg-white/95 dark:bg-black/92 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 text-neutral-950 dark:text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg py-1"
          aria-label="Blockchain Benue Home"
        >
          <span className="w-9 h-9 rounded-lg bg-black overflow-hidden flex items-center justify-center shrink-0 ring-1 ring-emerald-500/35 transition-transform duration-200 group-hover:scale-105">
            <img
              src={SITE_CONFIG.logoSrc}
              alt="Blockchain Benue official emblem"
              className="w-full h-full object-cover object-[18%_45%] scale-[2.35]"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-display font-bold text-lg tracking-tight whitespace-nowrap shrink-0">
            Blockchain Benue
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const isActive =
              page === item.page || (item.page === 'events' && page === 'event-detail');
            return (
              <a
                key={item.page}
                href={`/${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.page);
                }}
                className={`relative text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded link-glide ${
                  useLightText
                    ? isActive
                      ? 'text-emerald-400'
                      : 'text-neutral-200 hover:text-white'
                    : isActive
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-emerald-500 to-green-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white rounded-lg bg-emerald-600 hover:bg-emerald-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-600/25 active:scale-[0.98] transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            Join Community
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2 rounded-lg transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center ${
              useLightText
                ? 'text-white hover:bg-white/10'
                : 'text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white dark:bg-neutral-950 text-neutral-950 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 shadow-lg px-4 py-4"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => handleNav('home')}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                  page === 'home'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                    : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-900'
                }`}
              >
                Home
              </button>
              {NAV_LINKS.map((item) => {
                const isActive =
                  page === item.page || (item.page === 'events' && page === 'event-detail');
                return (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => handleNav(item.page)}
                    className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                      isActive
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-2 mt-2 border-t border-neutral-100 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="w-full py-2.5 px-4 text-sm font-semibold text-white rounded-lg bg-emerald-600 hover:bg-emerald-500 cursor-pointer"
                >
                  Join Community
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

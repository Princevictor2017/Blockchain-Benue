import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useTheme } from './ThemeContext';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="absolute bottom-0 left-0 right-0 h-[2.5px] origin-left bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-600 pointer-events-none"
    />
  );
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggleTheme}
      className={`group inline-flex items-center gap-2.5 p-1.5 pr-3 rounded-full border transition-all duration-200 shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
        isDark
          ? 'bg-neutral-950/95 border-neutral-800 text-white hover:border-emerald-400/70 shadow-black/50'
          : 'bg-white/95 border-neutral-200 text-neutral-900 hover:border-emerald-500 shadow-black/10'
      } backdrop-blur-md ${className}`}
    >
      <span
        className={`relative w-12 h-6 rounded-full p-0.5 flex items-center transition-colors duration-200 ${
          isDark
            ? 'bg-gradient-to-r from-emerald-600 to-green-500'
            : 'bg-neutral-200'
        }`}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 520, damping: 32 }}
          className={`w-5 h-5 rounded-full flex items-center justify-center shadow-sm ${
            isDark ? 'ml-6 bg-black text-emerald-400' : 'ml-0 bg-white text-emerald-600'
          }`}
        >
          {isDark ? (
            <Moon className="w-3 h-3" aria-hidden="true" />
          ) : (
            <Sun className="w-3 h-3" aria-hidden="true" />
          )}
        </motion.span>
      </span>
      <span className="text-xs font-semibold whitespace-nowrap select-none">
        {isDark ? 'Dark' : 'Light'}
      </span>
    </button>
  );
}

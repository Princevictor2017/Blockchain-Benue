import React, { useEffect, useRef, useState } from 'react';
import { Heart, Loader2 } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({
  value,
  suffix = '',
  durationMs = 1300,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    setDisplay(0);
    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, durationMs, prefersReducedMotion]);

  return (
    <span ref={ref} className="font-mono-nums inline-block">
      {display}
      {suffix}
    </span>
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 20,
  scale = 1,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScaleReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} y={14} scale={0.96} className={className}>
      {children}
    </Reveal>
  );
}

export function StaggerGrid({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.065,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
  hoverLift = true,
}: {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.45, ease: EASE_OUT },
        },
      }}
      whileHover={
        hoverLift
          ? {
              y: -4,
              transition: { duration: 0.18, ease: EASE_OUT },
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function LoadingSpinner({
  size = 'sm',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClass =
    size === 'lg' ? 'w-7 h-7' : size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  return (
    <Loader2
      className={`${sizeClass} animate-spin ${className}`}
      aria-hidden="true"
    />
  );
}

export function LoadingProgressBar({ active }: { active: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  if (!active) return null;

  return (
    <div
      role="progressbar"
      aria-label="Submitting request"
      aria-busy="true"
      className="w-full h-1 rounded-full overflow-hidden bg-neutral-200 dark:bg-neutral-800"
    >
      {prefersReducedMotion ? (
        <div className="h-full w-2/3 bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-600" />
      ) : (
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-600"
        />
      )}
    </div>
  );
}

const LIKED_STORAGE_KEY = 'bb_liked_items_v1';

export function HeartPulseButton({
  itemId,
  label = 'Appreciate photo',
  className = '',
}: {
  itemId: string;
  label?: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [liked, setLiked] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(LIKED_STORAGE_KEY);
      if (saved) {
        const list = JSON.parse(saved);
        return Array.isArray(list) && list.includes(itemId);
      }
    } catch {
      // Ignore storage read errors
    }
    return false;
  });
  const [burstKey, setBurstKey] = useState(0);

  const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !liked;
    setLiked(next);
    if (next) setBurstKey((k) => k + 1);

    try {
      const saved = window.localStorage.getItem(LIKED_STORAGE_KEY);
      const list: string[] = saved ? JSON.parse(saved) : [];
      const nextList = next
        ? Array.from(new Set([...list, itemId]))
        : list.filter((id) => id !== itemId);
      window.localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <motion.button
      type="button"
      onClick={toggleLike}
      aria-label={label}
      aria-pressed={liked}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.85 }}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-full backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
        liked
          ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/40'
          : 'bg-black/55 text-white/90 hover:bg-black/75 hover:text-emerald-300 border border-white/15'
      } ${className}`}
    >
      <motion.span
        key={burstKey}
        animate={
          prefersReducedMotion
            ? undefined
            : liked
            ? { scale: [1, 1.38, 0.95, 1.15, 1] }
            : { scale: [1, 1.12, 1] }
        }
        transition={
          liked
            ? { duration: 0.45, ease: EASE_OUT }
            : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
        }
        className="inline-flex"
      >
        <Heart className={`w-4 h-4 ${liked ? 'fill-black' : ''}`} aria-hidden="true" />
      </motion.span>
    </motion.button>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Blockchain Benue',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-neutral-950 via-black to-emerald-950 text-white/80 p-6 text-center"
      >
        <svg className="w-10 h-10 mb-2 text-emerald-400" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="16,3 28,10 28,22 16,29 4,22 4,10" stroke="currentColor" strokeWidth="1.75" />
          <polygon points="16,9 22,12.5 22,19.5 16,23 10,19.5 10,12.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="text-xs font-medium tracking-wide text-neutral-200">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800 skeleton-shimmer"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export function BlockchainNetworkVisual({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  const nodes = [
    { cx: 120, cy: 90, r: 5, color: '#4ade80' },
    { cx: 280, cy: 55, r: 6, color: '#10b981' },
    { cx: 430, cy: 135, r: 5, color: '#22c55e' },
    { cx: 210, cy: 210, r: 7, color: '#16a34a' },
    { cx: 360, cy: 260, r: 5, color: '#34d399' },
    { cx: 90, cy: 280, r: 4, color: '#ffffff' },
    { cx: 495, cy: 55, r: 4, color: '#4ade80' },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 3],
    [3, 4],
    [2, 4],
    [3, 5],
    [2, 6],
    [1, 6],
  ];

  return (
    <svg
      viewBox="0 0 560 340"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="bbEdgeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4ade80" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#10b981" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {edges.map(([a, b], idx) => (
        <g key={idx}>
          <line
            x1={nodes[a].cx}
            y1={nodes[a].cy}
            x2={nodes[b].cx}
            y2={nodes[b].cy}
            stroke="url(#bbEdgeGrad)"
            strokeWidth="1.25"
            strokeDasharray={idx % 2 === 0 ? 'none' : '4 4'}
          />
          {!prefersReducedMotion && idx % 2 === 0 && (
            <motion.circle
              r="2.5"
              fill="#4ade80"
              initial={{ cx: nodes[a].cx, cy: nodes[a].cy, opacity: 0 }}
              animate={{
                cx: [nodes[a].cx, nodes[b].cx],
                cy: [nodes[a].cy, nodes[b].cy],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 2.8 + idx * 0.35,
                repeat: Infinity,
                ease: 'linear',
                delay: idx * 0.4,
              }}
            />
          )}
        </g>
      ))}

      {nodes.map((node, i) => (
        <motion.g
          key={i}
          initial={prefersReducedMotion ? false : { opacity: 0.55 }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: [0.55, 1, 0.55],
                  scale: [1, 1.15, 1],
                }
          }
          transition={{
            duration: 3.4 + i * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
        >
          <circle cx={node.cx} cy={node.cy} r={node.r + 8} fill={node.color} fillOpacity="0.15" />
          <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.color} />
        </motion.g>
      ))}
    </svg>
  );
}

export interface StoryChapter {
  step: string;
  title: string;
  description: string;
  accent: string;
}

export function StoryTimeline({ chapters }: { chapters: StoryChapter[] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative pl-8 sm:pl-10 space-y-8">
      <div
        aria-hidden="true"
        className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-neutral-200 dark:bg-neutral-800 overflow-hidden"
      >
        <motion.div
          initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: EASE_OUT }}
          className="w-full h-full origin-top bg-gradient-to-b from-emerald-500 via-green-500 to-emerald-700"
        />
      </div>

      {chapters.map((chapter, idx) => (
        <motion.div
          key={chapter.step}
          initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT }}
          className="relative rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 shadow-xs hover:shadow-md hover:border-emerald-400 dark:hover:border-emerald-500/60 transition-all duration-200"
        >
          <span
            aria-hidden="true"
            className={`absolute -left-[25px] sm:-left-[29px] top-7 w-3.5 h-3.5 rounded-full ring-4 ring-white dark:ring-black bg-gradient-to-br ${chapter.accent}`}
          />
          <span className="font-mono-nums text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {chapter.step}
          </span>
          <h3 className="font-display font-bold text-lg sm:text-xl text-neutral-950 dark:text-white mt-1">
            {chapter.title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mt-2">
            {chapter.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

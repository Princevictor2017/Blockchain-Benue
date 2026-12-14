import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CommunityPhoto } from '../data/community';
import { HeartPulseButton, SafeImage } from './MotionPrimitives';

interface LightboxModalProps {
  photos: CommunityPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({ photos, activeIndex, onClose, onNavigate }: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, photos.length, onClose, onNavigate]);

  const current = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {activeIndex !== null && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-5xl w-full bg-neutral-950 border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white">
              <div className="flex items-center gap-2 text-xs text-neutral-300 truncate">
                <span className="font-medium text-emerald-400">{current.eventTag}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-nums">
                  {activeIndex + 1} / {photos.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <HeartPulseButton itemId={current.id} label={`Appreciate ${current.eventTag} photo`} />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close photo viewer"
                  className="p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative bg-black aspect-[16/10] max-h-[70vh] w-full overflow-hidden flex items-center justify-center">
              <SafeImage
                src={current.src}
                alt={current.alt}
                className={`w-full h-full object-contain ${
                  current.cropClass ? 'object-cover ' + current.cropClass : ''
                }`}
                loading="eager"
              />

              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 hover:scale-105 text-white flex items-center justify-center border border-white/20 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 hover:scale-105 text-white flex items-center justify-center border border-white/20 transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 text-sm text-neutral-200">{current.caption}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

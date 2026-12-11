import { useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryItem } from '../data/site';

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onNav: (index: number) => void;
}

export default function GalleryLightbox({ items, index, onClose, onNav }: LightboxProps) {
  const item = items[index];

  const prev = useCallback(() => onNav((index - 1 + items.length) % items.length), [index, items.length, onNav]);
  const next = useCallback(() => onNav((index + 1) % items.length), [index, items.length, onNav]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  if (!item) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="lightbox-backdrop fixed inset-0 z-[60] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="container-lux flex items-center justify-between py-5 text-ivory">
        <p className="text-[12px] uppercase tracking-[0.3em] text-champagne">
          {item.category} — {index + 1} / {items.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex h-11 w-11 items-center justify-center border border-ivory/25 transition-colors hover:border-champagne hover:text-champagne"
        >
          <X size={19} />
        </button>
      </div>

      <div className="container-lux flex min-h-0 flex-1 items-center justify-center gap-3 pb-4 sm:gap-6" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={prev}
          aria-label="Previous image"
          className="hidden h-12 w-12 shrink-0 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-champagne hover:text-champagne sm:flex"
        >
          <ChevronLeft size={20} />
        </button>

        <motion.figure
          key={item.src}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex min-h-0 max-h-full flex-col items-center"
        >
          <img src={item.src} alt={item.alt} className="max-h-[68vh] w-auto max-w-full border border-champagne/20 object-contain" />
          <figcaption className="mt-4 text-center">
            <p className="font-display text-2xl italic text-ivory">{item.title}</p>
            <p className="mt-1 text-[13px] font-light text-ivory/50">Brand photography for illustration — not a client result.</p>
          </figcaption>
        </motion.figure>

        <button
          type="button"
          onClick={next}
          aria-label="Next image"
          className="hidden h-12 w-12 shrink-0 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-champagne hover:text-champagne sm:flex"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="flex items-center justify-center gap-3 pb-8 sm:hidden" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={prev} aria-label="Previous image" className="flex h-12 w-12 items-center justify-center border border-ivory/25 text-ivory">
          <ChevronLeft size={20} />
        </button>
        <button type="button" onClick={next} aria-label="Next image" className="flex h-12 w-12 items-center justify-center border border-ivory/25 text-ivory">
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}

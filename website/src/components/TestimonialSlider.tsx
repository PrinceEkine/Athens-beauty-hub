import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, BadgeCheck } from 'lucide-react';
import { testimonials } from '../data/site';

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir: 1 | -1) => {
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 7000);
    return () => clearInterval(id);
  }, [paused, go]);

  const t = testimonials[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative mx-auto max-w-3xl text-center"
    >
      <Quote size={40} className="mx-auto rotate-180 text-champagne/50" />
      <div className="relative mt-6 min-h-[220px] sm:min-h-[190px]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={index}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.5 }}
          >
            <blockquote className="font-display text-2xl font-medium italic leading-snug text-charcoal sm:text-[28px]">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6">
              {t.rating ? (
                <div className="flex items-center justify-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} className={i < (t.rating ?? 0) ? 'fill-champagne text-champagne' : 'text-charcoal/25'} />
                  ))}
                </div>
              ) : (
                <p className="inline-flex items-center gap-2 border border-dashed border-champagne/60 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#8a6a2f]">
                  <BadgeCheck size={13} />
                  Awaiting genuine reviews
                </p>
              )}
              <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.24em] text-charcoal">{t.name}</p>
              <p className="mt-1 text-[14px] font-light text-charcoal/55">{t.detail}</p>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-400 ${i === index ? 'w-8 bg-champagne' : 'w-1.5 bg-charcoal/20 hover:bg-charcoal/40'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

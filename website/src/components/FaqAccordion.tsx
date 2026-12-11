import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { Faq } from '../data/site';

export default function FaqAccordion({ items, dark = false }: { items: Faq[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={`divide-y ${dark ? 'divide-ivory/10' : 'divide-charcoal/10'} border-y ${dark ? 'border-ivory/10' : 'border-charcoal/10'}`}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="flex items-baseline gap-4">
                <span className={`font-display text-sm italic ${dark ? 'text-champagne/70' : 'text-[#a5823f]'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={`font-display text-xl font-medium transition-colors sm:text-2xl ${dark ? 'text-ivory group-hover:text-champagne' : 'text-charcoal group-hover:text-[#8a6a2f]'}`}>
                  {f.q}
                </span>
              </span>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-400 ${
                  isOpen
                    ? 'rotate-45 border-champagne bg-champagne text-obsidian'
                    : dark
                      ? 'border-ivory/25 text-champagne group-hover:border-champagne'
                      : 'border-charcoal/25 text-[#8a6a2f] group-hover:border-champagne'
                }`}
              >
                <Plus size={17} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`max-w-3xl pb-7 pl-9 pr-4 text-[16px] font-light leading-relaxed ${dark ? 'text-ivory/70' : 'text-charcoal/70'}`}>
                    {f.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

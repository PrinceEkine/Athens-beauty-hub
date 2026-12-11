import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import GalleryLightbox from '../components/GalleryLightbox';
import { Reveal } from '../components/Reveal';
import { galleryCategories, galleryItems } from '../data/site';

export default function GalleryPage() {
  const [filter, setFilter] = useState<(typeof galleryCategories)[number]>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = filter === 'All' ? galleryItems : galleryItems.filter((g) => g.category === filter);

  return (
    <>
      <Seo
        title="Gallery"
        description="The Athan's Beauty Hub portfolio — an editorial gallery of smiles, studio moments and beauty details across all five treatments."
        path="/gallery"
      />
      <PageHero
        eyebrow="The portfolio"
        titleLines={['Moments of Glow']}
        intro="An editorial look at the Hub — smiles, details and studio moments across every ritual we offer."
        crumb="Gallery"
        image="/images/hero-portrait.jpg"
        imageAlt="Naturally smiling woman with a radiant smile"
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-lux">
          {/* Filters */}
          <Reveal className="flex flex-wrap gap-2.5">
            {galleryCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.2em] transition-all duration-300 ${
                  filter === c
                    ? 'border-obsidian bg-obsidian text-champagne'
                    : 'border-charcoal/20 text-charcoal/70 hover:border-champagne hover:text-[#8a6a2f]'
                }`}
              >
                {c}
              </button>
            ))}
          </Reveal>

          {/* Editorial grid */}
          <motion.div layout className="mt-10 grid auto-rows-[168px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-5 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visible.map((g, i) => (
                <motion.button
                  layout
                  key={g.src}
                  type="button"
                  onClick={() => setLightbox(i)}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45 }}
                  aria-label={`Open ${g.title} in full view`}
                  className={`group relative overflow-hidden text-left ${
                    g.span === 'tall' ? 'row-span-2' : g.span === 'wide' ? 'col-span-2' : ''
                  }`}
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-obsidian/5 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.26em] text-champagne">{g.category}</span>
                      <span className="mt-1 block font-display text-lg italic leading-tight text-ivory sm:text-xl">{g.title}</span>
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/40 text-ivory opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <Expand size={15} />
                    </span>
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          <Reveal delay={0.05}>
            <p className="mx-auto mt-10 max-w-2xl text-center text-[14px] font-light italic leading-relaxed text-charcoal/55">
              Brand photography shown for illustration and inspiration — these images are not client treatment results.
              Real client stories, shared with permission, will be marked as such.
            </p>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {lightbox !== null && visible[lightbox] && (
          <GalleryLightbox items={visible} index={lightbox} onClose={() => setLightbox(null)} onNav={setLightbox} />
        )}
      </AnimatePresence>

      <CtaBand title="Picture your own glow here." />
    </>
  );
}

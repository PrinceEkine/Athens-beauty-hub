import { Link } from 'react-router-dom';
import { BadgeCheck, MessageSquareHeart, Quote, Star } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import TestimonialSlider from '../components/TestimonialSlider';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { testimonials } from '../data/site';

export default function TestimonialsPage() {
  const genuineCount = testimonials.filter((t) => !t.placeholder).length;

  return (
    <>
      <Seo
        title="Testimonials"
        description="Client voices at Athan's Beauty Hub — genuine words from genuine visits. Only real experiences earn a place on our wall."
        path="/testimonials"
      />
      <PageHero
        eyebrow="Client voices"
        titleLines={['Smiles That Speak']}
        intro="Our wall of love is kept honest — every review published here comes from a genuine client experience."
        crumb="Testimonials"
        image="/images/editorial-red.jpg"
        imageAlt="Elegant editorial beauty portrait"
      />

      {/* Featured slider */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-lux">
          <Reveal className="border border-champagne/40 bg-white/70 px-6 py-12 sm:px-14">
            <TestimonialSlider />
          </Reveal>
        </div>
      </section>

      {/* Glow strip — decorative brand photography */}
      <section className="border-y border-champagne/30 bg-white py-10">
        <div className="container-lux">
          <Reveal>
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              <img src="/images/smile-macro.jpg" alt="Bright smile detail" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
              <img src="/images/glow-closeup.jpg" alt="Radiant portrait detail" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
              <img src="/images/smile-macro-3.jpg" alt="Smile in warm light" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
            </div>
            <p className="mt-4 text-center text-[13px] font-light italic text-charcoal/50">
              The glow we work for — illustrative brand photography.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Wall */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="container-lux">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="display-xl max-w-lg text-4xl sm:text-5xl">The wall of love.</h2>
            <p className="max-w-sm text-[15px] font-light text-charcoal/60">
              {genuineCount === 0
                ? 'Our first genuine reviews are on their way — this wall is ready and waiting.'
                : `${genuineCount} genuine ${genuineCount === 1 ? 'review' : 'reviews'} and counting.`}
            </p>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <StaggerItem key={t.name} className="h-full">
                <figure
                  className={`flex h-full flex-col p-8 ${
                    t.placeholder ? 'border border-dashed border-[#a5823f]/60 bg-white/50' : 'border border-charcoal/10 bg-white shadow-[0_20px_50px_-24px_rgba(9,7,7,0.3)]'
                  }`}
                >
                  <Quote size={26} className="rotate-180 text-champagne" />
                  <blockquote className="mt-5 flex-1 font-display text-[21px] italic leading-snug text-charcoal/90">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-charcoal/10 pt-5">
                    {t.rating ? (
                      <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={14} className={i < (t.rating ?? 0) ? 'fill-champagne text-champagne' : 'text-charcoal/25'} />
                        ))}
                      </div>
                    ) : (
                      <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#8a6a2f]">
                        <BadgeCheck size={13} /> Placeholder — awaiting genuine review
                      </p>
                    )}
                    <p className="mt-2.5 text-[13px] font-medium uppercase tracking-[0.2em]">{t.name}</p>
                    <p className="mt-0.5 text-[14px] font-light text-charcoal/55">{t.detail}</p>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.05}>
            <div className="mt-12 flex flex-col items-center gap-6 bg-obsidian px-8 py-12 text-center text-ivory sm:flex-row sm:justify-between sm:text-left">
              <div className="flex items-center gap-5">
                <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-champagne/50 text-champagne sm:flex">
                  <MessageSquareHeart size={24} />
                </span>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl">Visited us recently?</h3>
                  <p className="mt-1 max-w-md text-[15px] font-light text-ivory/65">
                    Tell us how your smile feels now — your honest words guide future clients to their glow.
                  </p>
                </div>
              </div>
              <Link to="/contact" className="btn-gold shrink-0">
                Share Feedback
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Your story could shine here." />
    </>
  );
}

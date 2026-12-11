import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LineReveal } from './Reveal';

interface PageHeroProps {
  eyebrow: string;
  titleLines: string[];
  intro?: string;
  crumb?: string;
  children?: ReactNode;
  image?: string;
  imageAlt?: string;
}

/** Cinematic dark page header shared by interior pages. */
export default function PageHero({ eyebrow, titleLines, intro, crumb, children, image, imageAlt }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-obsidian pb-16 pt-36 text-ivory sm:pb-20 sm:pt-44">
      {/* Ambient texture: soft gold glow + faint ring */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-champagne/10 blur-[140px]" />
        <div className="absolute -left-52 bottom-0 h-[380px] w-[380px] rounded-full bg-blush/[0.07] blur-[140px]" />
        {!image && (
          <>
            <div className="absolute -right-24 top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-champagne/15 lg:block" />
            <div className="absolute -right-12 top-1/2 hidden h-[360px] w-[360px] -translate-y-1/2 rounded-full border border-champagne/10 lg:block" />
          </>
        )}
      </div>

      <div className={`container-lux relative ${image ? 'grid items-center gap-12 lg:grid-cols-12' : ''}`}>
        <div className={image ? 'lg:col-span-7' : ''}>
        {crumb && (
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-ivory/45"
          >
            <Link to="/" className="transition-colors hover:text-champagne">
              Home
            </Link>
            <span className="h-px w-8 bg-champagne/50" />
            <span className="text-champagne">{crumb}</span>
          </motion.nav>
        )}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="eyebrow"
        >
          {eyebrow}
        </motion.p>
        <h1 className="display-xl mt-5 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
          <LineReveal lines={titleLines} />
        </h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-6 max-w-xl text-lg font-light leading-relaxed text-ivory/70"
          >
            {intro}
          </motion.p>
        )}
        {children && <div className="mt-9">{children}</div>}
        </div>
        {image && (
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]">
              <div aria-hidden className="absolute -inset-3 rounded-b-[24px] rounded-t-[999px] border border-champagne/40" />
              <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-champagne/15 blur-[80px]" />
              <img
                src={image}
                alt={imageAlt ?? ''}
                className="aspect-[3/4] w-full rounded-b-[20px] rounded-t-[999px] object-cover"
              />
            </div>
          </motion.div>
        )}
      </div>
      <div className="gold-rule absolute bottom-0 left-0 right-0 opacity-60" />
    </section>
  );
}

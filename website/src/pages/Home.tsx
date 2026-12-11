import { Suspense, lazy, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  Gem,
  HeartHandshake,
  Smile,
  Sparkles,
  Users,
  Armchair,
} from 'lucide-react';
import Seo from '../components/Seo';
import CtaBand from '../components/CtaBand';
import TestimonialSlider from '../components/TestimonialSlider';
import { serviceIconFor } from '../components/ServiceIcons';
import { ImageReveal, LineReveal, Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { business, galleryItems, services, values } from '../data/site';

const ToothScene = lazy(() => import('../components/ToothScene'));

const valueIcons = [HeartHandshake, Gem, Armchair, Users, Smile];

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yPortrait = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-obsidian text-ivory">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-champagne/[0.08] blur-[140px]" />
        <div className="absolute right-0 top-0 h-[360px] w-[360px] rounded-full bg-blush/[0.08] blur-[140px]" />
        <div className="absolute -right-32 bottom-0 hidden h-[560px] w-[560px] rounded-full border border-champagne/10 lg:block" />
      </div>

      <div className="container-lux grid items-center gap-14 pb-24 pt-32 sm:pt-36 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-44">
        <motion.div style={reduce ? undefined : { y: yCopy }} className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-blush/60 bg-blush/10 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.26em] text-blush">
              <Sparkles size={14} />
              Welcome to Athan&apos;s Beauty Hub
            </span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-3 font-script text-3xl text-blush sm:text-4xl"
          >
            {business.tagline}
          </motion.p>
          <h1 className="display-xl mt-4 text-[13vw] sm:text-7xl xl:text-[86px]">
            <LineReveal lines={['Your Beauty &', 'Dental Care', 'Partner.']} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-7 max-w-xl text-[17px] font-light leading-relaxed text-ivory/70"
          >
            Discover the perfect balance of beautiful smiles, confident expression and personalized dental care. At
            Athan&apos;s Beauty Hub, your smile and beauty deserve exceptional attention.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <Link to="/book" className="btn-gold">
              <CalendarCheck size={16} />
              Book an Appointment
            </Link>
            <Link to="/services" className="btn-outline-light">
              Explore Our Services
              <ArrowRight size={16} />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] uppercase tracking-[0.24em] text-ivory/50"
          >
            <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-champagne" /> 5 signature treatments</span>
            <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-champagne" /> Personal consultation</span>
            <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-blush" /> Welcoming studio</span>
          </motion.div>
        </motion.div>

        {/* Portrait composition */}
        <div className="relative lg:col-span-6">
          <motion.div
            style={reduce ? undefined : { y: yPortrait }}
            className="relative mx-auto max-w-[420px] lg:ml-auto lg:mr-8 lg:max-w-[460px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35 }}
              className="relative"
            >
              <div aria-hidden className="absolute -inset-3 rounded-t-[999px] rounded-b-[28px] border border-champagne/40" />
              <div className="overflow-hidden rounded-t-[999px] rounded-b-[24px]">
                <img
                  src="/images/hero-portrait.jpg"
                  alt="Naturally smiling woman with a radiant, confident smile"
                  className="aspect-[3/4] w-full object-cover"
                  loading="eager"
                  width={900}
                  height={1200}
                />
              </div>
              <div aria-hidden className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-[24px] bg-gradient-to-t from-obsidian/35 via-transparent to-transparent" />
            </motion.div>

            {/* Floating 3D tooth */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="absolute -bottom-8 -left-4 h-40 w-40 sm:-bottom-10 sm:-left-24 sm:h-60 sm:w-60 lg:-left-28 lg:h-72 lg:w-72"
            >
              <Suspense fallback={null}>
                <ToothScene className="h-full w-full" />
              </Suspense>
            </motion.div>

            {/* Care badge */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.95 }}
              className="animate-float-soft absolute -right-3 top-16 border border-champagne/30 bg-charcoal/90 px-5 py-4 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:-right-8"
            >
              <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-champagne">
                <Sparkles size={14} /> Personalized care
              </p>
              <p className="mt-1.5 font-display text-xl italic text-ivory">Made for your smile</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="relative border-t border-champagne/15 bg-black/40">
        <div className="container-lux flex items-stretch gap-1 overflow-x-auto py-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {services.map((s, i) => {
            const SIcon = serviceIconFor(s.slug);
            return (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15 + i * 0.09, duration: 0.6 }}
              className="min-w-[170px] flex-1"
            >
              <Link
                to={`/services/${s.slug}`}
                className="group flex items-center gap-3.5 px-4 py-2"
                aria-label={`Explore ${s.title}`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-champagne/60 bg-champagne/10 text-champagne transition-all duration-300 group-hover:bg-champagne group-hover:text-obsidian">
                  <SIcon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-champagne/70">{s.index}</span>
                  <span className="mt-0.5 block whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.16em] text-ivory/85 transition-colors group-hover:text-champagne">
                    {s.shortTitle}
                  </span>
                </span>
              </Link>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...services.map((s) => s.title), 'Smile', 'Glow', 'Be You'];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-obsidian/10 bg-champagne py-4" aria-hidden>
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8 whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.3em] text-obsidian">
                {item}
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-obsidian/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Welcome() {
  return (
    <section id="welcome" className="bg-ivory py-20 sm:py-28">
      <div className="container-lux grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <ImageReveal src="/images/reception.jpg" alt="Elegant Athan's Beauty Hub style studio interior" className="w-[86%]" imgClassName="aspect-[4/5]" />
          <Reveal delay={0.2} className="absolute -bottom-10 right-0 w-[52%] border-8 border-ivory shadow-[0_30px_70px_rgba(9,7,7,0.25)]">
            <img src="/images/glow-closeup.jpg" alt="Radiant close-up portrait with glowing skin" className="aspect-square w-full object-cover" loading="lazy" />
          </Reveal>
          <Reveal delay={0.3} className="absolute -top-6 right-2 sm:-top-8 sm:right-6">
            <img src="/logos/logo-circle-light.png" alt="Athan's Beauty Hub emblem" className="h-20 w-20 rounded-full border border-champagne/50 object-cover shadow-xl sm:h-28 sm:w-28" loading="lazy" />
          </Reveal>
        </div>
        <div className="pt-6 lg:pt-0">
          <Reveal>
            <p className="eyebrow">Welcome to Athan&apos;s</p>
            <h2 className="display-xl mt-4 text-4xl sm:text-5xl lg:text-6xl">
              The house of the <em className="text-[#8a6a2f]">confident</em> smile.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-[17px] font-light leading-relaxed text-charcoal/75">
              Athan&apos;s Beauty Hub is where dentistry meets beauty ritual. Every treatment — from braces to tooth
              gems — is delivered with personal attention, honest guidance and an uncompromising eye for detail.
            </p>
            <p className="mt-4 text-[17px] font-light leading-relaxed text-charcoal/75">
              Step into a calm, beautiful studio, and step out with a smile you cannot wait to share.
            </p>
          </Reveal>
          <StaggerGroup className="mt-8 grid gap-3 sm:grid-cols-3">
            {['Personalized attention', 'Professional service', 'Welcoming studio'].map((t) => (
              <StaggerItem key={t} className="flex items-center gap-2.5 border border-charcoal/12 bg-white/60 px-4 py-3 text-[13px] font-medium uppercase tracking-[0.14em]">
                <Check size={15} className="shrink-0 text-[#8a6a2f]" /> {t}
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal delay={0.15}>
            <Link to="/about" className="group mt-9 inline-flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.26em] text-charcoal">
              <span className="border-b border-champagne pb-1 transition-colors group-hover:text-[#8a6a2f]">Discover our story</span>
              <ArrowRight size={16} className="text-[#8a6a2f] transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-lux">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow">Our treatments</p>
            <h2 className="display-xl mt-4 max-w-xl text-4xl sm:text-5xl lg:text-6xl">Five rituals. One radiant you.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[16px] font-light leading-relaxed text-charcoal/65">
              Each service is a considered experience — consult, treat, glow. Explore the ritual that fits your smile.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-16 sm:space-y-20">
          {services.map((s, i) => {
            const flip = i % 2 === 1;
            const pink = s.accent === 'pink';
            return (
              <article key={s.slug} className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={`relative lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
                  <span aria-hidden className={`pointer-events-none absolute -top-10 select-none font-display text-[110px] font-semibold leading-none sm:text-[150px] ${flip ? '-right-2 text-charcoal/[0.05]' : '-left-2 text-charcoal/[0.05]'}`}>
                    {s.index}
                  </span>
                  <Link to={`/services/${s.slug}`} aria-label={`Explore ${s.title}`} className="block overflow-hidden">
                    <ImageReveal src={s.image} alt={s.imageAlt} imgClassName="aspect-[16/10] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
                  </Link>
                </div>
                <div className={`lg:col-span-6 ${flip ? 'lg:order-1 lg:text-right' : ''}`}>
                  <Reveal>
                    <p className={`text-[12px] font-medium uppercase tracking-[0.3em] ${pink ? 'text-blush' : 'text-[#a5823f]'}`}>
                      Ritual {s.index}
                    </p>
                    <h3 className="display-xl mt-3 text-4xl sm:text-5xl">
                      <Link to={`/services/${s.slug}`} className="transition-colors hover:text-[#8a6a2f]">{s.title}</Link>
                    </h3>
                    <p className="mt-2 font-display text-2xl italic text-charcoal/60">{s.tagline}</p>
                    <p className={`mt-5 max-w-lg text-[16px] font-light leading-relaxed text-charcoal/70 ${flip ? 'lg:ml-auto' : ''}`}>
                      {s.description[0]}
                    </p>
                    <div className={`mt-7 flex flex-wrap items-center gap-5 ${flip ? 'lg:justify-end' : ''}`}>
                      <Link to={`/services/${s.slug}`} className="group/link inline-flex items-center gap-2.5 text-[13px] font-medium uppercase tracking-[0.24em]">
                        <span className="border-b border-charcoal/30 pb-1 transition-colors group-hover/link:border-champagne group-hover/link:text-[#8a6a2f]">Explore service</span>
                        <ArrowUpRight size={16} className="text-[#8a6a2f] transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                      </Link>
                      <Link to="/book" className="btn-outline-dark !px-6 !py-3 !text-[11px]">Book now</Link>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Signature() {
  return (
    <section className="relative overflow-hidden bg-obsidian py-20 text-ivory sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/3 top-0 h-[400px] w-[600px] -translate-y-1/2 rounded-full bg-champagne/[0.07] blur-[140px]" />
        <div className="absolute -left-28 bottom-0 h-[420px] w-[420px] rounded-full border border-champagne/10" />
      </div>
      <div className="container-lux relative grid items-center gap-14 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <ImageReveal src="/images/editorial-red.jpg" alt="Elegant editorial beauty portrait" className="mx-auto w-[82%] sm:w-[70%]" imgClassName="aspect-[3/4]" />
          <div className="absolute -right-2 bottom-6 h-48 w-48 sm:right-6 sm:h-64 sm:w-64">
            <Suspense fallback={null}>
              <ToothScene accent="pink" speed={0.7} className="h-full w-full" />
            </Suspense>
          </div>
          <Reveal delay={0.2} className="absolute left-0 top-10 border border-blush/40 bg-obsidian/85 px-5 py-4 backdrop-blur-sm sm:left-4">
            <p className="font-script text-3xl text-blush">extraordinary</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.28em] text-ivory/60">by design</p>
          </Reveal>
        </div>
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow">The signature experience</p>
            <h2 className="display-xl mt-4 text-4xl sm:text-5xl lg:text-6xl">
              Your Smile Deserves Something <em className="gold-text not-italic">Extraordinary.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-[17px] font-light leading-relaxed text-ivory/70">
              This is more than an appointment — it is a ritual of becoming. Settle into the chair, breathe out, and
              let our team compose the brightest version of your smile while you simply glow.
            </p>
          </Reveal>
          <StaggerGroup className="mt-8 space-y-4">
            {['Unhurried, one-to-one appointments', 'Honest guidance at every step', 'Finishing touches that photograph beautifully'].map((t) => (
              <StaggerItem key={t} className="flex items-center gap-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/50 text-champagne">
                  <Check size={15} />
                </span>
                <span className="text-[16px] font-light text-ivory/80">{t}</span>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal delay={0.15}>
            <Link to="/book" className="btn-gold mt-10">
              <CalendarCheck size={16} />
              Reserve Your Ritual
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="container-lux grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow">Why Athan&apos;s Beauty Hub</p>
              <h2 className="display-xl mt-4 text-4xl sm:text-5xl lg:text-6xl">Chosen for the way we care.</h2>
              <p className="mt-6 max-w-md text-[16px] font-light leading-relaxed text-charcoal/65">
                Technique matters — but how a visit makes you feel matters more. Here is the promise behind every
                appointment at the Hub.
              </p>
              <Link to="/testimonials" className="group mt-8 inline-flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.26em]">
                <span className="border-b border-champagne pb-1 transition-colors group-hover:text-[#8a6a2f]">Client voices</span>
                <ArrowRight size={16} className="text-[#8a6a2f] transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <StaggerGroup className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {values.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <StaggerItem key={v.title} className="group flex gap-6 py-7 sm:items-center sm:gap-8">
                  <span className="font-display text-4xl font-medium text-charcoal/15 transition-colors duration-300 group-hover:text-champagne sm:text-5xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#a5823f]/40 text-[#8a6a2f] transition-all duration-300 group-hover:border-champagne group-hover:bg-champagne group-hover:text-obsidian sm:h-14 sm:w-14">
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block font-display text-2xl font-medium sm:text-[26px]">{v.title}</span>
                    <span className="mt-1.5 block max-w-xl text-[15px] font-light leading-relaxed text-charcoal/65">{v.text}</span>
                  </span>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

function GalleryTeaser() {
  return (
    <section className="bg-charcoal py-20 text-ivory sm:py-24">
      <div className="container-lux flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <p className="eyebrow">The portfolio</p>
          <h2 className="display-xl mt-4 text-4xl sm:text-5xl">Moments of glow.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link to="/gallery" className="group inline-flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.26em] text-ivory">
            <span className="border-b border-champagne pb-1 transition-colors group-hover:text-champagne">Open full gallery</span>
            <ArrowRight size={16} className="text-champagne transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </Reveal>
      </div>
      <Reveal delay={0.1} className="container-lux mt-10">
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {galleryItems.slice(0, 6).map((g) => (
            <Link key={g.src} to="/gallery" className="group relative h-72 w-56 shrink-0 snap-start overflow-hidden sm:h-80 sm:w-64">
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent opacity-80" />
              <span className="absolute bottom-4 left-4 right-4">
                <span className="block text-[10px] uppercase tracking-[0.28em] text-champagne">{g.category}</span>
                <span className="mt-1 block font-display text-xl italic">{g.title}</span>
              </span>
            </Link>
          ))}
          <Link to="/gallery" className="flex h-72 w-56 shrink-0 snap-start flex-col items-center justify-center gap-4 border border-champagne/40 bg-obsidian text-center transition-colors hover:bg-champagne hover:text-obsidian sm:h-80 sm:w-64">
            <span className="font-display text-3xl italic">View all</span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-current">
              <ArrowRight size={18} />
            </span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function TestimonialsTeaser() {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="container-lux grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow">Client voices</p>
            <h2 className="display-xl mt-4 text-4xl sm:text-5xl">Smiles that speak.</h2>
            <p className="mt-5 text-[16px] font-light leading-relaxed text-charcoal/65">
              Real visits, real confidence. Our testimonial wall is kept honest — only genuine client words earn a
              place here.
            </p>
            <Link to="/testimonials" className="btn-outline-dark mt-8">
              All Testimonials
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <Reveal delay={0.1} className="border border-champagne/40 bg-white/70 px-6 py-12 sm:px-12">
            <TestimonialSlider />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title="Smile • Glow • Be You"
        description="Athan's Beauty Hub is your beauty and dental care partner — braces, teeth whitening, teeth scaling, tooth gems and general dental care in a luxurious, welcoming studio."
        path="/"
      />
      <Hero />
      <Marquee />
      <Welcome />
      <ServicesPreview />
      <Signature />
      <WhyChoose />
      <GalleryTeaser />
      <TestimonialsTeaser />
      <CtaBand />
    </>
  );
}

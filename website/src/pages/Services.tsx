import { useRef, type ReactNode, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarCheck, Check, MessagesSquare, ClipboardList, Sparkles, HeartHandshake } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { ImageReveal, Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { services, type Service } from '../data/site';

function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
  }

  function onLeave() {
    const el = ref.current;
    if (el) el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`transition-transform duration-300 ease-out ${className}`}>
      {children}
    </div>
  );
}

function ServiceCard({ s }: { s: Service }) {
  const pink = s.accent === 'pink';
  return (
    <Tilt className="h-full">
      <article className="card-lift group flex h-full flex-col border border-charcoal/10 bg-white">
        <Link to={`/services/${s.slug}`} className="relative block overflow-hidden" aria-label={`Explore ${s.title}`}>
          <img
            src={s.image}
            alt={s.imageAlt}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.06]"
          />
          <span className={`absolute left-5 top-5 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.24em] ${pink ? 'bg-blush text-obsidian' : 'bg-obsidian/85 text-champagne'} backdrop-blur-sm`}>
            Ritual {s.index}
          </span>
        </Link>
        <div className="flex flex-1 flex-col p-7 sm:p-8">
          <h2 className="font-display text-3xl font-medium sm:text-[34px]">
            <Link to={`/services/${s.slug}`} className="transition-colors hover:text-[#8a6a2f]">{s.title}</Link>
          </h2>
          <p className={`mt-1 font-display text-xl italic ${pink ? 'text-blush' : 'text-charcoal/55'}`}>{s.tagline}</p>
          <p className="mt-4 flex-1 text-[15px] font-light leading-relaxed text-charcoal/70">{s.description[0]}</p>
          <ul className="mt-5 space-y-2">
            {s.benefits.slice(0, 3).map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[14px] font-light text-charcoal/70">
                <Check size={15} className={`mt-0.5 shrink-0 ${pink ? 'text-blush' : 'text-[#8a6a2f]'}`} />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-charcoal/10 pt-6">
            <Link to={`/services/${s.slug}`} className="group/link inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.22em]">
              <span className="border-b border-charcoal/30 pb-0.5 transition-colors group-hover/link:border-champagne group-hover/link:text-[#8a6a2f]">Explore service</span>
              <ArrowUpRight size={15} className="text-[#8a6a2f]" />
            </Link>
            <Link to="/book" className="btn-gold ml-auto !px-5 !py-2.5 !text-[10px]">
              <CalendarCheck size={13} /> Book
            </Link>
          </div>
        </div>
      </article>
    </Tilt>
  );
}

const steps = [
  { icon: MessagesSquare, title: 'Consult', text: 'We listen to your goals and assess your smile — unhurried and honest.' },
  { icon: ClipboardList, title: 'Plan', text: 'You receive a clear, personal plan. Nothing begins without your full comfort.' },
  { icon: Sparkles, title: 'Treat', text: 'Relax in the chair while careful, professional work transforms your smile.' },
  { icon: HeartHandshake, title: 'Glow', text: 'Aftercare guidance keeps your results radiant long after you leave.' },
];

export default function Services() {
  const [featured, ...rest] = services;
  return (
    <>
      <Seo
        title="Our Services"
        description="Braces, teeth whitening, teeth scaling, tooth gems and general dental care — five signature rituals at Athan's Beauty Hub."
        path="/services"
      />
      <PageHero
        eyebrow="Treatments & rituals"
        titleLines={['Our Services']}
        intro="Five signature rituals, one promise: personal attention, honest guidance and a smile that photographs beautifully."
        crumb="Services"
        image="/images/smile-macro-3.jpg"
        imageAlt="Smile detail in warm studio light"
      />

      {/* Featured treatment */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-lux grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[12px] font-medium uppercase tracking-[0.3em] text-[#a5823f]">Featured ritual — {featured.index}</p>
              <h2 className="display-xl mt-3 text-5xl sm:text-6xl">{featured.title}</h2>
              <p className="mt-2 font-display text-2xl italic text-charcoal/60">{featured.tagline}</p>
              <p className="mt-6 max-w-xl text-[17px] font-light leading-relaxed text-charcoal/75">{featured.description[0]}</p>
              <p className="mt-4 max-w-xl text-[17px] font-light leading-relaxed text-charcoal/75">{featured.description[1]}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to={`/services/${featured.slug}`} className="btn-outline-dark">
                  Explore {featured.title}
                  <ArrowUpRight size={16} />
                </Link>
                <Link to="/book" className="btn-gold">
                  <CalendarCheck size={16} />
                  Book Appointment
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Link to={`/services/${featured.slug}`} aria-label={`Explore ${featured.title}`}>
              <ImageReveal src={featured.image} alt={featured.imageAlt} imgClassName="aspect-[4/5]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Remaining treatments */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-lux">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="display-xl max-w-lg text-4xl sm:text-5xl">The complete ritual menu.</h2>
            <p className="max-w-sm text-[15px] font-light text-charcoal/60">
              Hover a card to feel its depth — every ritual opens into its own detailed experience.
            </p>
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-7 md:grid-cols-2">
            {rest.map((s) => (
              <StaggerItem key={s.slug} className="h-full">
                <ServiceCard s={s} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Visit flow */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-lux">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How a visit flows</p>
            <h2 className="display-xl mt-4 text-4xl sm:text-5xl">Effortless, from hello to glow.</h2>
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((st, i) => (
              <StaggerItem key={st.title} className="relative text-center">
                {i < steps.length - 1 && (
                  <span aria-hidden className="absolute left-[calc(50%+44px)] top-9 hidden h-px w-[calc(100%-88px)] bg-champagne/50 lg:block" />
                )}
                <span className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[#a5823f]/40 bg-ivory text-[#8a6a2f]">
                  <st.icon size={26} />
                </span>
                <p className="mt-4 font-display text-lg italic text-[#a5823f]">Step {i + 1}</p>
                <h3 className="mt-1 font-display text-2xl font-medium">{st.title}</h3>
                <p className="mx-auto mt-2 max-w-[240px] text-[14px] font-light leading-relaxed text-charcoal/65">{st.text}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand title="Not sure which ritual fits? Start with a consultation." />
    </>
  );
}

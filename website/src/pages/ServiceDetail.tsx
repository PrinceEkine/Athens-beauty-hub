import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarCheck, Check, Info, MessageCircle } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { ImageReveal, Reveal } from '../components/Reveal';
import NotFound from './NotFound';
import { business, serviceBySlug, services } from '../data/site';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = slug ? serviceBySlug(slug) : undefined;

  if (!service) return <NotFound />;

  const idx = services.findIndex((s) => s.slug === service.slug);
  const prev = services[(idx - 1 + services.length) % services.length];
  const next = services[(idx + 1) % services.length];
  const pink = service.accent === 'pink';
  const waHref = business.whatsapp
    ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(`Hello ${business.name}, I have a question about ${service.title}.`)}`
    : '';

  return (
    <>
      <Seo
        title={service.title}
        description={`${service.title} at Athan's Beauty Hub — ${service.tagline} ${service.description[0]}`}
        path={`/services/${service.slug}`}
        image={service.image}
      />
      <PageHero
        eyebrow={`Ritual ${service.index} — Services`}
        titleLines={[service.title]}
        intro={service.tagline}
        crumb={service.title}
      >
        <div className="flex flex-wrap gap-4">
          <Link to="/book" className="btn-gold">
            <CalendarCheck size={16} />
            Book This Treatment
          </Link>
          <Link to="/services" className="btn-outline-light">
            <ArrowLeft size={16} />
            All Services
          </Link>
        </div>
      </PageHero>

      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-lux grid gap-12 lg:grid-cols-12">
          {/* Main content */}
          <div className="lg:col-span-7">
            <ImageReveal src={service.image} alt={service.imageAlt} eager imgClassName="aspect-[16/9]" />
            <Reveal delay={0.05}>
              <h2 className="display-xl mt-10 text-3xl sm:text-4xl">The experience.</h2>
              {service.description.map((p) => (
                <p key={p.slice(0, 24)} className="mt-5 text-[17px] font-light leading-relaxed text-charcoal/78">
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.05}>
              <h3 className="display-xl mt-12 text-3xl">What you can look forward to.</h3>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 border border-charcoal/10 bg-white p-5 text-[15px] font-light leading-relaxed">
                    <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${pink ? 'bg-blush/15 text-blush' : 'bg-champagne/15 text-[#8a6a2f]'}`}>
                      <Check size={14} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mt-10 flex gap-4 border border-champagne/50 bg-champagne/[0.08] p-6">
                <Info size={20} className="mt-0.5 shrink-0 text-[#8a6a2f]" />
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[#8a6a2f]">Good to know</p>
                  <p className="mt-2 text-[15px] font-light leading-relaxed text-charcoal/75">{service.durationNote}</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sticky side card */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal className="border border-charcoal/10 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(9,7,7,0.3)] sm:p-10">
                <p className={`text-[12px] font-medium uppercase tracking-[0.3em] ${pink ? 'text-blush' : 'text-[#a5823f]'}`}>
                  Ritual {service.index}
                </p>
                <p className="display-xl mt-2 text-4xl">{service.title}</p>
                <p className="mt-2 font-display text-xl italic text-charcoal/55">{service.tagline}</p>
                <div className="gold-rule my-7 opacity-70" />
                <Link to="/book" className="btn-gold w-full">
                  <CalendarCheck size={16} />
                  Book Appointment
                </Link>
                {waHref ? (
                  <a href={waHref} target="_blank" rel="noreferrer" className="btn-outline-dark mt-4 w-full">
                    <MessageCircle size={16} />
                    Ask on WhatsApp
                  </a>
                ) : (
                  <Link to="/contact" className="btn-outline-dark mt-4 w-full">
                    Ask Us Anything
                  </Link>
                )}
                <p className="mt-5 text-center text-[13px] font-light text-charcoal/50">
                  Every booking starts with a personal consultation.
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-7 border border-charcoal/10 bg-cream p-8">
                <p className="text-[12px] font-medium uppercase tracking-[0.3em] text-charcoal/55">Other rituals</p>
                <ul className="mt-5 space-y-1">
                  {services.filter((s) => s.slug !== service.slug).map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="group flex items-center justify-between border-b border-charcoal/10 py-3 last:border-0"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-display text-sm italic text-[#a5823f]">{s.index}</span>
                          <span className="font-display text-xl transition-colors group-hover:text-[#8a6a2f]">{s.title}</span>
                        </span>
                        <ArrowRight size={16} className="text-charcoal/30 transition-all group-hover:translate-x-1 group-hover:text-[#8a6a2f]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {/* Prev / next */}
      <nav aria-label="More services" className="grid border-t border-charcoal/10 bg-white sm:grid-cols-2">
        <Link to={`/services/${prev.slug}`} className="group flex items-center gap-5 p-8 transition-colors hover:bg-cream sm:p-10">
          <ArrowLeft size={22} className="shrink-0 text-[#8a6a2f] transition-transform group-hover:-translate-x-1.5" />
          <span>
            <span className="block text-[11px] uppercase tracking-[0.28em] text-charcoal/50">Previous ritual</span>
            <span className="mt-1 block font-display text-2xl sm:text-3xl">{prev.title}</span>
          </span>
        </Link>
        <Link to={`/services/${next.slug}`} className="group flex items-center justify-end gap-5 border-t border-charcoal/10 p-8 text-right transition-colors hover:bg-cream sm:border-l sm:border-t-0 sm:p-10">
          <span>
            <span className="block text-[11px] uppercase tracking-[0.28em] text-charcoal/50">Next ritual</span>
            <span className="mt-1 block font-display text-2xl sm:text-3xl">{next.title}</span>
          </span>
          <ArrowRight size={22} className="shrink-0 text-[#8a6a2f] transition-transform group-hover:translate-x-1.5" />
        </Link>
      </nav>

      <CtaBand title={`Ready for your ${service.shortTitle.toLowerCase()} ritual?`} />
    </>
  );
}

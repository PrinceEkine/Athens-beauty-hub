import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarCheck, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { business } from '../data/site';

export default function ContactPage() {
  const waHref = business.whatsapp
    ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(`Hello ${business.name}, I have a question.`)}`
    : '';
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`;
  const liveSocials = business.socials.filter((s) => s.href);

  const cards = [
    {
      icon: Phone,
      title: 'Call us',
      body: business.phoneDisplay,
      action: business.phoneHref ? { label: 'Call now', href: `tel:${business.phoneHref}` } : null,
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      body: business.whatsapp ? 'Fast replies, booking help & questions.' : 'Our WhatsApp line is coming soon — please use the booking form for now.',
      action: waHref ? { label: 'Chat now', href: waHref } : null,
    },
    {
      icon: Mail,
      title: 'Email',
      body: business.email,
      action: { label: 'Write to us', href: `mailto:${business.email}` },
    },
  ];

  return (
    <>
      <Seo
        title="Contact"
        description="Reach Athan's Beauty Hub — phone, WhatsApp, email, opening hours and studio location. We reply personally to every message."
        path="/contact"
      />
      <PageHero
        eyebrow="Say hello"
        titleLines={['We Would Love', 'to Hear From You.']}
        intro="Questions, bookings or just a little curiosity — every message is answered personally by our team."
        crumb="Contact"
        image="/images/reception.jpg"
        imageAlt="Elegant beauty studio interior"
      >
        <div className="flex flex-wrap gap-4">
          <Link to="/book" className="btn-gold">
            <CalendarCheck size={16} />
            Book Appointment
          </Link>
          {waHref && (
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-outline-light">
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          )}
        </div>
      </PageHero>

      {/* Contact cards */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-lux">
          <StaggerGroup className="grid gap-6 md:grid-cols-3">
            {cards.map((c) => (
              <StaggerItem key={c.title} className="h-full">
                <div className="card-lift flex h-full flex-col border border-charcoal/10 bg-white p-8 sm:p-10">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-obsidian text-champagne">
                    <c.icon size={24} />
                  </span>
                  <h2 className="mt-6 font-display text-3xl font-medium">{c.title}</h2>
                  <p className="mt-2 flex-1 break-words text-[16px] font-light leading-relaxed text-charcoal/70">{c.body}</p>
                  {c.action ? (
                    <a
                      href={c.action.href}
                      {...(c.action.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="group mt-6 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.24em]"
                    >
                      <span className="border-b border-champagne pb-1 transition-colors group-hover:text-[#8a6a2f]">{c.action.label}</span>
                      <ArrowUpRight size={15} className="text-[#8a6a2f]" />
                    </a>
                  ) : (
                    <p className="mt-6 text-[12px] uppercase tracking-[0.24em] text-charcoal/40">Details coming soon</p>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Visit + hours */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Reveal className="border border-charcoal/10 bg-white p-8 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-obsidian text-champagne">
                <MapPin size={24} />
              </span>
              <h2 className="mt-6 font-display text-3xl font-medium">Visit the studio</h2>
              {business.address ? (
                <p className="mt-2 text-[16px] font-light leading-relaxed text-charcoal/70">{business.address}</p>
              ) : (
                <div className="mt-3 border border-dashed border-[#a5823f]/60 bg-cream/60 p-5">
                  <p className="text-[15px] font-light italic leading-relaxed text-charcoal/65">{business.addressNote}</p>
                </div>
              )}
              <div className="mt-6 overflow-hidden border border-charcoal/10">
                <iframe
                  title={`Map — ${business.name}`}
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full"
                  style={{ border: 0, filter: 'grayscale(35%) sepia(10%)' }}
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col border border-charcoal/10 bg-obsidian p-8 text-ivory sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-champagne/50 text-champagne">
                <Clock size={24} />
              </span>
              <h2 className="mt-6 font-display text-3xl font-medium">Opening hours</h2>
              <ul className="mt-4 divide-y divide-ivory/10">
                {business.hours.map((h) => (
                  <li key={h.days} className="flex items-center justify-between py-4">
                    <span className="text-[15px] font-light text-ivory/75">{h.days}</span>
                    <span className="text-[15px] font-medium tracking-wide text-champagne">{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[14px] font-light italic text-ivory/50">
                Need a time outside these hours? Send a request — we will do our best.
              </p>
              <div className="mt-auto pt-8">
                <p className="text-[12px] uppercase tracking-[0.28em] text-champagne">Follow the glow</p>
                <div className="mt-4 flex flex-wrap gap-4">
                  {liveSocials.length > 0 ? (
                    liveSocials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 border border-ivory/20 px-4 py-2.5 text-[12px] uppercase tracking-[0.2em] text-ivory/75 transition-colors hover:border-champagne hover:text-champagne"
                      >
                        {s.label}
                        <ArrowUpRight size={13} />
                      </a>
                    ))
                  ) : (
                    <p className="text-[13px] font-light italic text-ivory/45">Social profiles coming soon.</p>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to book directly? It takes a minute." />
    </>
  );
}

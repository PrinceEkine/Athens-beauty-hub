import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail, CalendarCheck, ArrowUpRight } from 'lucide-react';
import { business, navLinks, photoCredits, services } from '../data/site';

export default function Footer() {
  const year = new Date().getFullYear();
  const liveSocials = business.socials.filter((s) => s.href);

  return (
    <footer className="bg-obsidian text-ivory">
      <div className="gold-rule" />
      <div className="container-lux grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr] lg:py-20">
        <div>
          <Link to="/" aria-label={`${business.name} — home`}>
            <img src="/logos/logo-horizontal-dark.png" alt={business.name} className="h-16 w-auto mix-blend-screen" loading="lazy" />
          </Link>
          <p className="mt-6 max-w-xs font-body text-[15px] font-light leading-relaxed text-ivory/65">
            Your beauty &amp; dental care partner — beautiful smiles, confident expression and personalized care in one
            luxurious studio.
          </p>
          <p className="mt-5 text-[11px] uppercase tracking-[0.32em] text-champagne">{business.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-[12px] font-medium uppercase tracking-[0.28em] text-champagne">Explore</h3>
          <ul className="mt-6 space-y-3">
            {navLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.href} className="text-[15px] font-light text-ivory/70 transition-colors hover:text-champagne">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/faqs" className="text-[15px] font-light text-ivory/70 transition-colors hover:text-champagne">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="text-[15px] font-light text-ivory/70 transition-colors hover:text-champagne">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="text-[12px] font-medium uppercase tracking-[0.28em] text-champagne">Services</h3>
          <ul className="mt-6 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="text-[15px] font-light text-ivory/70 transition-colors hover:text-champagne"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-[12px] font-medium uppercase tracking-[0.28em] text-champagne">Visit Us</h3>
          <ul className="mt-6 space-y-4 text-[15px] font-light text-ivory/70">
            <li className="flex gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-champagne" />
              <span>{business.address || business.addressNote}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={17} className="mt-0.5 shrink-0 text-champagne" />
              {business.phoneHref ? (
                <a href={`tel:${business.phoneHref}`} className="transition-colors hover:text-champagne">
                  {business.phoneDisplay}
                </a>
              ) : (
                <span>{business.phoneDisplay}</span>
              )}
            </li>
            <li className="flex gap-3">
              <Mail size={17} className="mt-0.5 shrink-0 text-champagne" />
              <a href={`mailto:${business.email}`} className="transition-colors hover:text-champagne">
                {business.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock size={17} className="mt-0.5 shrink-0 text-champagne" />
              <span>
                {business.hours[0].days}: {business.hours[0].time}
              </span>
            </li>
          </ul>
          <Link to="/book" className="btn-gold mt-7 !px-6 !py-3 text-[11px]">
            <CalendarCheck size={15} />
            Book Appointment
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {liveSocials.length > 0 ? (
              liveSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-[12px] uppercase tracking-[0.2em] text-ivory/60 transition-colors hover:text-champagne"
                >
                  {s.label}
                  <ArrowUpRight size={13} />
                </a>
              ))
            ) : (
              <p className="text-[12px] uppercase tracking-[0.2em] text-ivory/40">Social links coming soon</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-lux flex flex-col gap-2 py-6 text-[13px] font-light text-ivory/45 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p className="max-w-2xl lg:text-right" title={photoCredits}>
            Brand photography for illustration only — not client results. Photos via Pexels.
          </p>
        </div>
      </div>
    </footer>
  );
}

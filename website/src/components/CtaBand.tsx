import { Link } from 'react-router-dom';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import { business } from '../data/site';
import { Reveal } from './Reveal';

interface CtaBandProps {
  title?: string;
  text?: string;
}

/** Dark booking call-to-action band used across pages. */
export default function CtaBand({
  title = 'Ready to love your smile?',
  text = 'Send us your preferred service, date and time — our team confirms every appointment personally.',
}: CtaBandProps) {
  const waHref = business.whatsapp
    ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
        `Hello ${business.name}, I would like to book an appointment.`,
      )}`
    : '';

  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-ivory sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[320px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/10 blur-[130px]" />
        <div className="absolute -bottom-40 -right-24 h-[380px] w-[380px] rounded-full border border-champagne/10" />
        <div className="absolute -bottom-32 -right-16 h-[260px] w-[260px] rounded-full border border-champagne/10" />
      </div>
      <div className="container-lux relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <Reveal>
          <p className="eyebrow">Begin your ritual</p>
          <h2 className="display-xl mt-4 max-w-xl text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-4 max-w-lg text-[16px] font-light leading-relaxed text-ivory/65">{text}</p>
        </Reveal>
        <Reveal delay={0.15} className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
          <Link to="/book" className="btn-gold whitespace-nowrap">
            <CalendarCheck size={16} />
            Book Appointment
          </Link>
          {waHref ? (
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-outline-light whitespace-nowrap">
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          ) : (
            <Link to="/contact" className="btn-outline-light whitespace-nowrap">
              Contact Us
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}

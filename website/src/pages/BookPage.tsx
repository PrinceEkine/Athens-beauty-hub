import { Link } from 'react-router-dom';
import { BadgeCheck, CalendarClock, MessagesSquare } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import BookingForm from '../components/BookingForm';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';

const steps = [
  { icon: MessagesSquare, title: '1. Send your request', text: 'Choose your ritual and your preferred date and time below.' },
  { icon: BadgeCheck, title: '2. We confirm personally', text: 'Our team reviews your request and confirms your slot with you directly.' },
  { icon: CalendarClock, title: '3. Arrive & glow', text: 'Come a few minutes early, settle in, and enjoy your ritual.' },
];

export default function BookPage() {
  return (
    <>
      <Seo
        title="Book Appointment"
        description="Request your appointment at Athan's Beauty Hub — choose your treatment, date and time. Every booking is confirmed personally."
        path="/book"
      />
      <PageHero
        eyebrow="Reservations"
        titleLines={['Book Your', 'Appointment.']}
        intro="Tell us what your smile needs and when suits you — we confirm every appointment personally."
        crumb="Book"
        image="/images/braces.jpg"
        imageAlt="Joyful smile wearing braces"
      />

      <section className="bg-cream py-16 sm:py-24">
        <div className="container-lux grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <h2 className="display-xl text-3xl sm:text-4xl">How booking works.</h2>
              <p className="mt-4 text-[15px] font-light leading-relaxed text-charcoal/65">
                Three simple steps between you and your glow. No payment is taken online — you only commit once we
                confirm.
              </p>
            </Reveal>
            <StaggerGroup className="mt-8 space-y-5">
              {steps.map((s) => (
                <StaggerItem key={s.title} className="flex gap-4 border border-charcoal/10 bg-white p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-obsidian text-champagne">
                    <s.icon size={21} />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-medium">{s.title}</span>
                    <span className="mt-1 block text-[14px] font-light leading-relaxed text-charcoal/65">{s.text}</span>
                  </span>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <Reveal delay={0.08} className="mt-8 hidden lg:block">
              <img
                src="/images/smile-closeup.jpg"
                alt="Natural confident smile"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <p className="mt-3 text-[13px] font-light italic text-charcoal/50">Your chair is waiting.</p>
            </Reveal>
            <Reveal delay={0.08} className="mt-8 lg:hidden">
              <img
                src="/images/smile-closeup.jpg"
                alt="Natural confident smile"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 text-[14px] font-light leading-relaxed text-charcoal/60">
                Questions first? Visit our <Link to="/faqs" className="underline decoration-champagne underline-offset-4 hover:text-[#8a6a2f]">FAQs</Link> or{' '}
                <Link to="/contact" className="underline decoration-champagne underline-offset-4 hover:text-[#8a6a2f]">contact page</Link>.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.05} className="border border-champagne/50 bg-white p-7 shadow-[0_30px_80px_-30px_rgba(9,7,7,0.35)] sm:p-10">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.3em] text-[#a5823f]">Reservation request</p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl">Your details, your ritual.</p>
                </div>
                <img src="/logos/logo-circle-light.png" alt="Athan's Beauty Hub emblem" className="hidden h-20 w-20 rounded-full border border-champagne/40 object-cover sm:block" />
              </div>
              <BookingForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

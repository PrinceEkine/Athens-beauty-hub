import { Link } from 'react-router-dom';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import FaqAccordion from '../components/FaqAccordion';
import { Reveal } from '../components/Reveal';
import { business, faqs } from '../data/site';

export default function FaqsPage() {
  return (
    <>
      <Seo
        title="FAQs"
        description="Answers about Athan's Beauty Hub services, booking, consultations, preparation and visiting the studio."
        path="/faqs"
      />
      <PageHero
        eyebrow="Good to know"
        titleLines={['Questions,', 'Answered.']}
        intro="Everything about our services, appointments and studio visits — in plain, honest language."
        crumb="FAQs"
        image="/images/spa.jpg"
        imageAlt="Calm beauty treatment in a serene studio"
      />

      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-lux grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <FaqAccordion items={faqs} />
            </Reveal>
          </div>
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal className="mb-6">
                <img
                  src="/images/clinic.jpg"
                  alt="Gentle professional care inside a modern clinic"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </Reveal>
              <Reveal className="bg-obsidian p-8 text-ivory sm:p-10">
                <p className="eyebrow">Still curious?</p>
                <h2 className="display-xl mt-3 text-3xl">Ask us anything.</h2>
                <p className="mt-4 text-[15px] font-light leading-relaxed text-ivory/65">
                  No question is too small when it comes to your smile. Reach out and a friendly human will reply.
                </p>
                <div className="mt-7 flex flex-col gap-3">
                  <Link to="/book" className="btn-gold w-full">
                    <CalendarCheck size={16} />
                    Book Appointment
                  </Link>
                  <Link to="/contact" className="btn-outline-light w-full">
                    <MessageCircle size={16} />
                    Contact Us
                  </Link>
                </div>
                {business.phoneHref ? (
                  <a href={`tel:${business.phoneHref}`} className="mt-6 block text-center text-[15px] tracking-wide text-champagne hover:text-metallic">
                    {business.phoneDisplay}
                  </a>
                ) : (
                  <p className="mt-6 text-center text-[13px] uppercase tracking-[0.22em] text-ivory/40">
                    {business.phoneDisplay}
                  </p>
                )}
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand title="Ready when you are." />
    </>
  );
}

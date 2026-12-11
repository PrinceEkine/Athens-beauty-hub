import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { Reveal } from '../components/Reveal';
import { business } from '../data/site';

const sections = [
  {
    title: 'Information we receive',
    body: [
      'When you send an appointment request, you share your name, phone number, email address, preferred service, date and time, and any message you choose to add.',
      'Until a booking backend is connected, your request is stored only in your own browser so you can review it, and is shared with our team only if you choose to send it via WhatsApp or email.',
    ],
  },
  {
    title: 'How we use it',
    body: [
      'We use your details solely to respond to your enquiry, arrange and confirm appointments, and provide the care you request.',
      'We do not sell your information, and we do not use it for marketing you have not agreed to.',
    ],
  },
  {
    title: 'WhatsApp and email',
    body: [
      'If you contact us through WhatsApp or email, your message is handled under the privacy terms of those providers in addition to this policy.',
    ],
  },
  {
    title: 'Photography',
    body: [
      'Brand photography on this website is illustrative and does not depict clients or treatment results. Any genuine client imagery will only ever be published with clear permission.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You may ask what information we hold about you, ask us to correct it, or ask us to delete it at any time.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="How Athan's Beauty Hub handles your information — appointment requests, WhatsApp and email enquiries, and your choices."
        path="/privacy"
      />
      <PageHero
        eyebrow="Trust & transparency"
        titleLines={['Privacy Policy']}
        intro="Your trust matters as much as your smile. Here is how we handle the little you share with us."
        crumb="Privacy"
      />

      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-lux max-w-3xl">
          <Reveal>
            <p className="text-[13px] uppercase tracking-[0.28em] text-charcoal/45">
              Last updated: December 2026
            </p>
          </Reveal>
          <div className="mt-10 space-y-12">
            {sections.map((s, i) => (
              <Reveal key={s.title} delay={0.03 * i}>
                <h2 className="flex items-baseline gap-4 font-display text-3xl font-medium">
                  <span className="text-lg italic text-[#a5823f]">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 32)} className="mt-4 text-[16px] font-light leading-relaxed text-charcoal/75">
                    {p}
                  </p>
                ))}
              </Reveal>
            ))}
            <Reveal>
              <div className="border border-champagne/50 bg-white p-7">
                <h2 className="font-display text-2xl font-medium">Contact us about privacy</h2>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-charcoal/70">
                  For any privacy question or request, email{' '}
                  <a href={`mailto:${business.email}`} className="underline decoration-champagne underline-offset-4 hover:text-[#8a6a2f]">
                    {business.email}
                  </a>{' '}
                  or reach us via the <Link to="/contact" className="underline decoration-champagne underline-offset-4 hover:text-[#8a6a2f]">contact page</Link>.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand title="Questions? We answer personally." />
    </>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Feather } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { ImageReveal, Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { values } from '../data/site';

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Beauty, confidence and the perfect smile — discover the philosophy, mission and welcoming experience behind Athan's Beauty Hub."
        path="/about"
      />
      <PageHero
        eyebrow="Our story"
        titleLines={['Beauty, Confidence', 'and the Perfect Smile.']}
        intro="Athan's Beauty Hub is a destination where dental care and beauty ritual meet — designed around one belief: every smile deserves exceptional attention."
        crumb="About"
        image="/images/glow-closeup.jpg"
        imageAlt="Radiant portrait embodying the Athan's glow"
      />

      {/* Philosophy */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">The philosophy</p>
              <h2 className="display-xl mt-4 text-4xl sm:text-5xl">Care that sees the person, not just the smile.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-[18px] font-light leading-relaxed text-charcoal/80 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:font-semibold first-letter:leading-[0.85] first-letter:text-[#8a6a2f]">
                A beautiful smile is never only about teeth. It is the confidence to laugh freely, the ease of being
                photographed, the quiet assurance of walking into any room as yourself. That is the feeling Athan&apos;s
                Beauty Hub exists to create.
              </p>
              <p className="mt-6 text-[17px] font-light leading-relaxed text-charcoal/75">
                Every visit is personal. We listen before we treat, explain before we begin, and finish only when you
                love what you see. No rush, no jargon, no cold clinical routine — just warm, attentive care in a studio
                designed for calm.
              </p>
              <blockquote className="mt-10 border-l-2 border-champagne pl-6 font-display text-2xl italic leading-snug text-charcoal/85 sm:text-[26px]">
                “Your smile and beauty deserve exceptional attention — so that is exactly what we give.”
              </blockquote>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <ImageReveal src="/images/spa.jpg" alt="Calm beauty treatment in a serene studio" imgClassName="aspect-[3/4]" />
            <Reveal delay={0.15}>
              <p className="mt-4 text-[13px] font-light italic text-charcoal/50">The calm room — where rituals begin.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission band */}
      <section className="relative overflow-hidden bg-charcoal py-20 text-center text-ivory sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[300px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/10 blur-[130px]" />
        </div>
        <div className="container-lux relative max-w-3xl">
          <Reveal>
            <p className="eyebrow">Our mission</p>
            <p className="display-xl mt-6 text-3xl leading-snug sm:text-4xl lg:text-[44px]">
              To give every client a healthier smile, a radiant glow and the confidence to be unapologetically
              themselves.
            </p>
            <div className="gold-rule mx-auto mt-8 max-w-xs" />
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-lux">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What we stand for</p>
            <h2 className="display-xl mt-4 text-4xl sm:text-5xl">Five promises, kept daily.</h2>
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-px overflow-hidden border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <StaggerItem key={v.title} className="group bg-white p-8 transition-colors duration-500 hover:bg-cream sm:p-10">
                <p className="font-display text-lg italic text-[#a5823f]">0{i + 1}</p>
                <h3 className="mt-3 font-display text-[26px] font-medium leading-tight">{v.title}</h3>
                <div className="mt-4 h-px w-10 bg-champagne transition-all duration-500 group-hover:w-20" />
                <p className="mt-4 text-[15px] font-light leading-relaxed text-charcoal/65">{v.text}</p>
              </StaggerItem>
            ))}
            <StaggerItem className="flex flex-col justify-between bg-obsidian p-8 text-ivory sm:p-10">
              <div>
                <p className="font-display text-lg italic text-champagne">06</p>
                <h3 className="mt-3 font-display text-[26px] font-medium leading-tight">Experience it yourself.</h3>
                <p className="mt-4 text-[15px] font-light leading-relaxed text-ivory/65">
                  Promises are proven in the chair. Book a consultation and feel the difference personal attention makes.
                </p>
              </div>
              <Link to="/book" className="btn-gold mt-8 !px-6 !py-3 text-[11px]">
                <CalendarCheck size={15} />
                Book Appointment
              </Link>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Studio + founder placeholder */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-lux grid items-center gap-14 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-5">
            <ImageReveal src="/images/clinic.jpg" alt="Professional dental care at the studio" imgClassName="aspect-[3/4]" className="mt-10" />
            <ImageReveal src="/images/tools.jpg" alt="Fine dental instruments" imgClassName="aspect-[3/4]" />
          </div>
          <div>
            <Reveal>
              <p className="eyebrow">A note from the heart</p>
              <h2 className="display-xl mt-4 text-4xl sm:text-5xl">The story continues with you.</h2>
              <p className="mt-6 text-[17px] font-light leading-relaxed text-charcoal/75">
                Athan&apos;s Beauty Hub grows one smile at a time. Every client who walks through our doors becomes part
                of a story about confidence, care and glow — and we would love your chapter to be next.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 border border-dashed border-[#a5823f]/60 bg-white/60 p-7">
                <p className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.26em] text-[#8a6a2f]">
                  <Feather size={14} /> Founder&apos;s note — coming soon
                </p>
                <p className="mt-3 font-display text-xl italic leading-relaxed text-charcoal/60">
                  This space is reserved for a personal welcome from the owner of Athan&apos;s Beauty Hub.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <Link to="/services" className="group mt-8 inline-flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.26em]">
                <span className="border-b border-champagne pb-1 transition-colors group-hover:text-[#8a6a2f]">Explore our services</span>
                <ArrowRight size={16} className="text-[#8a6a2f] transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand title="Come as you are. Leave glowing." />
    </>
  );
}

import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarCheck } from 'lucide-react';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="This page does not exist — but your glow still awaits. Return home or book an appointment at Athan's Beauty Hub."
        path="/404"
      />
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-obsidian text-center text-ivory">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/3 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/10 blur-[140px]" />
          <div className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/10" />
        </div>
        <div className="container-lux relative">
          <p className="eyebrow">Lost your way?</p>
          <p className="display-xl gold-text mt-4 text-[26vw] leading-none sm:text-[180px]">404</p>
          <h1 className="display-xl mt-2 text-4xl sm:text-5xl">This page slipped away.</h1>
          <p className="mx-auto mt-5 max-w-md text-[16px] font-light leading-relaxed text-ivory/65">
            The page you are looking for does not exist — but your glow still awaits. Let us guide you back.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/" className="btn-gold">
              <ArrowLeft size={16} />
              Back Home
            </Link>
            <Link to="/book" className="btn-outline-light">
              <CalendarCheck size={16} />
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

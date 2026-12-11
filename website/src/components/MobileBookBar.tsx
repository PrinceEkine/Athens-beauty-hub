import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { business } from '../data/site';

/** Sticky mobile booking bar — hidden on desktop and on the booking page itself. */
export default function MobileBookBar() {
  const { pathname } = useLocation();
  if (pathname === '/book') return null;

  const waHref = business.whatsapp
    ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
        `Hello ${business.name}, I would like to book an appointment.`,
      )}`
    : '';

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-champagne/25 bg-obsidian/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden">
      <div className="flex gap-3">
        <Link to="/book" className="btn-gold flex-1 !py-3.5 !text-[11px]">
          <CalendarCheck size={15} />
          Book Appointment
        </Link>
        {waHref ? (
          <a href={waHref} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="btn-outline-light !px-4">
            <MessageCircle size={18} />
          </a>
        ) : business.phoneHref ? (
          <a href={`tel:${business.phoneHref}`} aria-label="Call us" className="btn-outline-light !px-4">
            <Phone size={18} />
          </a>
        ) : (
          <Link to="/contact" aria-label="Contact us" className="btn-outline-light !px-4">
            <Phone size={18} />
          </Link>
        )}
      </div>
    </div>
  );
}

import { MessageCircle } from 'lucide-react';
import { business } from '../data/site';

/** Floating WhatsApp button — renders only once the number is configured. */
export default function WhatsAppFloat() {
  if (!business.whatsapp) return null;
  const href = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    `Hello ${business.name}, I have a question about your services.`,
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-24 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-obsidian shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-110 lg:bottom-7 lg:right-7"
    >
      <MessageCircle size={24} />
    </a>
  );
}

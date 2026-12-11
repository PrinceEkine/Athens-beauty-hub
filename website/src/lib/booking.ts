import { business } from '../data/site';

export interface BookingRequest {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

export interface BookingResult {
  ok: boolean;
  reference?: string;
  error?: string;
}

export interface BookingAdapter {
  submit(req: BookingRequest): Promise<BookingResult>;
}

const STORAGE_KEY = 'abh-booking-requests-v1';

function makeReference(): string {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `ABH-${code}`;
}

/**
 * Local adapter: persists the request in the browser and resolves a
 * reference. Swap for an Email/WhatsApp/Database adapter when the
 * backend is connected — the form code does not change.
 */
export class LocalBookingAdapter implements BookingAdapter {
  async submit(req: BookingRequest): Promise<BookingResult> {
    await new Promise((r) => setTimeout(r, 1200));
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list = raw ? (JSON.parse(raw) as unknown[]) : [];
      const reference = makeReference();
      list.push({ ...req, reference, createdAt: new Date().toISOString() });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return { ok: true, reference };
    } catch {
      return { ok: false, error: 'We could not save your request in this browser. Please try again or contact us directly.' };
    }
  }
}

export const bookingAdapter: BookingAdapter = new LocalBookingAdapter();

/** Prefilled WhatsApp message carrying the booking details. */
export function whatsappBookingUrl(req: BookingRequest, reference?: string): string {
  if (!business.whatsapp) return '';
  const lines = [
    `Hello ${business.name},`,
    `I would like to request an appointment${reference ? ` (${reference})` : ''}.`,
    '',
    `Name: ${req.name}`,
    `Phone: ${req.phone}`,
    `Service: ${req.service}`,
    `Preferred date: ${req.date}`,
    `Preferred time: ${req.time}`,
  ];
  if (req.message.trim()) lines.push('', `Note: ${req.message.trim()}`);
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const timeSlots = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
];

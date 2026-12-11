import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, CheckCircle2, Loader2, MessageCircle, AlertCircle } from 'lucide-react';
import { services } from '../data/site';
import { bookingAdapter, timeSlots, whatsappBookingUrl, type BookingRequest } from '../lib/booking';

type Errors = Partial<Record<keyof BookingRequest, string>>;

const initial: BookingRequest = { name: '', phone: '', email: '', service: '', date: '', time: '', message: '' };

function validate(v: BookingRequest): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!/^[+\d][\d\s\-()]{6,}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (!v.service) e.service = 'Please choose a service.';
  if (!v.date) {
    e.date = 'Please choose a preferred date.';
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(`${v.date}T00:00:00`) < today) e.date = 'Please choose a date in the future.';
  }
  if (!v.time) e.time = 'Please choose a preferred time.';
  return e;
}

export default function BookingForm({ dark = false }: { dark?: boolean }) {
  const [values, setValues] = useState<BookingRequest>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const field = dark ? 'field-dark' : 'field-lux';
  const label = `mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] ${dark ? 'text-ivory/60' : 'text-charcoal/60'}`;
  const errText = 'mt-1.5 text-[13px] text-blush';

  const set = (k: keyof BookingRequest) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const todayStr = new Date().toISOString().slice(0, 10);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting || reference) return;
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSubmitting(true);
    setSubmitError(null);
    const result = await bookingAdapter.submit(values);
    setSubmitting(false);
    if (result.ok && result.reference) {
      setReference(result.reference);
    } else {
      setSubmitError(result.error ?? 'Something went wrong. Please try again.');
    }
  }

  if (reference) {
    const wa = whatsappBookingUrl(values, reference);
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className={`border p-8 text-center sm:p-12 ${dark ? 'border-champagne/25 bg-white/5' : 'border-champagne/40 bg-white'}`}
        role="status"
      >
        <CheckCircle2 size={44} className="mx-auto text-champagne" />
        <h3 className={`display-xl mt-5 text-3xl sm:text-4xl ${dark ? 'text-ivory' : 'text-charcoal'}`}>
          Request received
        </h3>
        <p className={`mt-2 text-[12px] uppercase tracking-[0.3em] ${dark ? 'text-champagne' : 'text-[#8a6a2f]'}`}>
          Reference {reference}
        </p>
        <p className={`mx-auto mt-5 max-w-md text-[15px] font-light leading-relaxed ${dark ? 'text-ivory/70' : 'text-charcoal/70'}`}>
          Thank you, {values.name.split(' ')[0]}. Your appointment request has been submitted and is{' '}
          <strong className="font-medium">awaiting confirmation</strong>. Our team will contact you shortly to confirm
          your {values.service} visit on {values.date} at {values.time}.
        </p>
        {wa && (
          <a href={wa} target="_blank" rel="noreferrer" className="btn-gold mt-8">
            <MessageCircle size={16} />
            Send via WhatsApp
          </a>
        )}
        <p className={`mt-6 text-[13px] font-light ${dark ? 'text-ivory/45' : 'text-charcoal/50'}`}>
          A submitted request is not a confirmed appointment until you hear from us.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="bk-name" className={label}>Full name *</label>
        <input id="bk-name" type="text" autoComplete="name" placeholder="Your full name" value={values.name} onChange={set('name')} className={field} />
        {errors.name && <p className={errText}>{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="bk-phone" className={label}>Phone number *</label>
        <input id="bk-phone" type="tel" autoComplete="tel" placeholder="+234 ..." value={values.phone} onChange={set('phone')} className={field} />
        {errors.phone && <p className={errText}>{errors.phone}</p>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="bk-email" className={label}>Email address *</label>
        <input id="bk-email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={set('email')} className={field} />
        {errors.email && <p className={errText}>{errors.email}</p>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="bk-service" className={label}>Preferred service *</label>
        <select id="bk-service" value={values.service} onChange={set('service')} className={field}>
          <option value="">Select a service…</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>{s.title}</option>
          ))}
          <option value="Not sure yet">Not sure yet — advise me</option>
        </select>
        {errors.service && <p className={errText}>{errors.service}</p>}
      </div>
      <div>
        <label htmlFor="bk-date" className={label}>Preferred date *</label>
        <input id="bk-date" type="date" min={todayStr} value={values.date} onChange={set('date')} className={field} />
        {errors.date && <p className={errText}>{errors.date}</p>}
      </div>
      <div>
        <label htmlFor="bk-time" className={label}>Preferred time *</label>
        <select id="bk-time" value={values.time} onChange={set('time')} className={field}>
          <option value="">Select a time…</option>
          {timeSlots.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        {errors.time && <p className={errText}>{errors.time}</p>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="bk-msg" className={label}>Additional message</label>
        <textarea id="bk-msg" rows={4} placeholder="Anything we should know before your visit?" value={values.message} onChange={set('message')} className={field} />
      </div>
      {submitError && (
        <p className="flex items-center gap-2 text-[14px] text-blush sm:col-span-2" role="alert">
          <AlertCircle size={16} /> {submitError}
        </p>
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={submitting} className="btn-gold w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-[320px]">
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Sending request…
            </>
          ) : (
            <>
              <CalendarCheck size={16} />
              Request Appointment
            </>
          )}
        </button>
        <p className={`mt-4 text-[13px] font-light ${dark ? 'text-ivory/45' : 'text-charcoal/50'}`}>
          Requests are confirmed personally by our team — submitting this form does not confirm an appointment.
        </p>
      </div>
    </form>
  );
}

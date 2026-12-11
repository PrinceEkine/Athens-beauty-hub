/* ------------------------------------------------------------------
 * Athan's Beauty Hub — central content store.
 * The business owner can update services, images, testimonials,
 * contact details, hours and social links here without touching
 * any page layout or component code.
 * ------------------------------------------------------------------ */

export interface BusinessInfo {
  name: string;
  tagline: string;
  /** Canonical site URL — update when the real domain is live. */
  siteUrl: string;
  phoneDisplay: string;
  /** Full international format, e.g. "+2348012345678". Empty until supplied. */
  phoneHref: string;
  /** WhatsApp number, digits only with country code. Empty until supplied. */
  whatsapp: string;
  email: string;
  address: string;
  addressNote: string;
  hours: { days: string; time: string }[];
  socials: { label: string; href: string }[];
  mapQuery: string;
}

export const business: BusinessInfo = {
  name: "Athan's Beauty Hub",
  tagline: 'Smile • Glow • Be You',
  siteUrl: 'https://athansbeautyhub.com',
  phoneDisplay: 'Phone number coming soon',
  phoneHref: '',
  whatsapp: '',
  email: 'hello@athansbeautyhub.com',
  address: '',
  addressNote: 'Visit address to be confirmed — please call or message us to find the studio.',
  hours: [
    { days: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '10:00 AM – 4:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  socials: [
    { label: 'Instagram', href: '' },
    { label: 'Facebook', href: '' },
    { label: 'TikTok', href: '' },
  ],
  mapQuery: "Athan's Beauty Hub",
};

export interface Service {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string[];
  benefits: string[];
  image: string;
  imageAlt: string;
  accent: 'gold' | 'pink';
  durationNote: string;
}

export const services: Service[] = [
  {
    slug: 'braces',
    index: '01',
    title: 'Braces',
    shortTitle: 'Braces',
    tagline: 'Alignment, artfully guided.',
    description: [
      'Braces gently guide your teeth into their ideal positions over time, shaping a smile that looks confident and feels comfortable.',
      'At Athan\u2019s Beauty Hub, your braces journey begins with a personal consultation where we listen to your goals, examine your smile and talk you through every step — so you always know what to expect.',
    ],
    benefits: [
      'Personal consultation before anything begins',
      'Step-by-step guidance throughout your journey',
      'Care focused on comfort and confidence',
      'A smile plan shaped around you',
    ],
    image: '/images/braces.jpg',
    imageAlt: 'Smiling woman wearing braces in a floral dress',
    accent: 'gold',
    durationNote: 'Treatment timelines vary — your plan is confirmed at consultation.',
  },
  {
    slug: 'teeth-whitening',
    index: '02',
    title: 'Teeth Whitening',
    shortTitle: 'Whitening',
    tagline: 'A brighter, photo-ready smile.',
    description: [
      'Our teeth whitening treatment is designed to lift everyday stains and refresh the natural brightness of your smile — perfect before weddings, portraits and milestone moments.',
      'Every whitening visit starts with a smile assessment, so the treatment is matched to your teeth and your expectations are set honestly.',
    ],
    benefits: [
      'Smile assessment before treatment',
      'Treatment matched to your teeth',
      'Honest guidance on expected results',
      'Aftercare advice to keep your glow',
    ],
    image: '/images/smile-macro.jpg',
    imageAlt: 'Close-up of a bright smile with red lipstick',
    accent: 'gold',
    durationNote: 'Results vary from smile to smile — we guide you honestly at your visit.',
  },
  {
    slug: 'teeth-scaling',
    index: '03',
    title: 'Teeth Scaling',
    shortTitle: 'Scaling',
    tagline: 'The foundation of a healthy smile.',
    description: [
      'Scaling carefully removes plaque and tartar that daily brushing cannot reach, leaving your teeth feeling deeply clean and refreshed.',
      'It is the essential maintenance behind every confident smile — thorough, professional and finished with a polish that lets your natural brightness show.',
    ],
    benefits: [
      'Removal of plaque and tartar build-up',
      'A deeply clean, refreshed feeling',
      'Polished finish for natural brightness',
      'Advice on keeping results between visits',
    ],
    image: '/images/checkup-detail.jpg',
    imageAlt: 'Close-up of professional dental scaling treatment',
    accent: 'gold',
    durationNote: 'Your clinician advises how often scaling suits your smile.',
  },
  {
    slug: 'tooth-gems',
    index: '04',
    title: 'Tooth Gems',
    shortTitle: 'Tooth Gems',
    tagline: 'A little jewellery for your smile.',
    description: [
      'Tooth gems are tiny crystals applied to the surface of a tooth — a tasteful, beauty-led detail that catches the light every time you smile.',
      'Choose your placement and your sparkle, and our team applies your gem with a gentle, non-invasive technique in a relaxed studio setting.',
    ],
    benefits: [
      'Range of crystal styles to choose from',
      'Gentle, non-invasive application',
      'Placed exactly where you want it',
      'Aftercare guidance included',
    ],
    image: '/images/smile-macro-2.jpg',
    imageAlt: 'Close-up of a radiant white smile',
    accent: 'pink',
    durationNote: 'Gem longevity varies — aftercare guidance is included with every application.',
  },
  {
    slug: 'general-dental-care',
    index: '05',
    title: 'General Dental Care',
    shortTitle: 'Dental Care',
    tagline: 'Everyday care, exceptional standards.',
    description: [
      'From routine check-ups to complete smile reviews, our general dental care keeps your teeth, gums and confidence in their best shape.',
      'Expect a warm welcome, unhurried appointments and clear explanations — professional dental care that never feels cold or clinical.',
    ],
    benefits: [
      'Warm, unhurried appointments',
      'Clear explanations in plain language',
      'Complete smile reviews',
      'A care plan built around you',
    ],
    image: '/images/clinic.jpg',
    imageAlt: 'Dentist providing gentle care to a patient in a modern clinic',
    accent: 'gold',
    durationNote: 'Your recall rhythm is agreed with you at your visit.',
  },
];

export const serviceBySlug = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);

/* ------------------------------ Gallery ------------------------------ */

export type GalleryCategory =
  | 'Braces'
  | 'Teeth Whitening'
  | 'Teeth Scaling'
  | 'Tooth Gems'
  | 'General Dental Care';

export const galleryCategories: ('All' | GalleryCategory)[] = [
  'All',
  'Braces',
  'Teeth Whitening',
  'Teeth Scaling',
  'Tooth Gems',
  'General Dental Care',
];

export interface GalleryItem {
  src: string;
  alt: string;
  category: GalleryCategory;
  title: string;
  /** Editorial grid emphasis. */
  span: 'tall' | 'wide' | 'std';
}

export const galleryItems: GalleryItem[] = [
  { src: '/images/braces.jpg', alt: 'Smiling woman wearing braces', category: 'Braces', title: 'Confidence in progress', span: 'tall' },
  { src: '/images/smile-macro.jpg', alt: 'Bright smile close-up', category: 'Teeth Whitening', title: 'The glow detail', span: 'std' },
  { src: '/images/checkup-detail.jpg', alt: 'Professional dental scaling', category: 'Teeth Scaling', title: 'Precision care', span: 'std' },
  { src: '/images/glow-closeup.jpg', alt: 'Radiant close-up portrait', category: 'Tooth Gems', title: 'Beauty, up close', span: 'wide' },
  { src: '/images/reception.jpg', alt: 'Elegant beauty studio interior', category: 'General Dental Care', title: 'The studio', span: 'wide' },
  { src: '/images/smile-macro-2.jpg', alt: 'Radiant white smile', category: 'Teeth Whitening', title: 'Fresh & bright', span: 'tall' },
  { src: '/images/tools.jpg', alt: 'Professional dental instruments', category: 'Teeth Scaling', title: 'The craft', span: 'std' },
  { src: '/images/clinic.jpg', alt: 'Dentist caring for a patient', category: 'General Dental Care', title: 'Gentle hands', span: 'std' },
  { src: '/images/smile-closeup.jpg', alt: 'Natural smiling portrait', category: 'Tooth Gems', title: 'Made to shine', span: 'std' },
  { src: '/images/spa.jpg', alt: 'Relaxing beauty treatment', category: 'General Dental Care', title: 'The calm room', span: 'tall' },
  { src: '/images/smile-macro-3.jpg', alt: 'Smile detail in warm light', category: 'Teeth Whitening', title: 'Light play', span: 'std' },
];

/* ---------------------------- Testimonials ---------------------------- */

export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
  rating: number | null;
  /** True until a genuine client review replaces it. */
  placeholder: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'This space is reserved for our first client stories. If Athan\u2019s Beauty Hub has made you smile, your words could shine here.',
    name: 'Your name here',
    detail: 'Valued client — review coming soon',
    rating: null,
    placeholder: true,
  },
  {
    quote:
      'Genuine reviews from real visits will appear in this gallery of voices. Every story published here will come from a true client experience.',
    name: 'Your story here',
    detail: 'Valued client — review coming soon',
    rating: null,
    placeholder: true,
  },
  {
    quote:
      'Visited us recently? Tell us how your smile feels now — your feedback helps others find the confidence you found.',
    name: 'Share your glow',
    detail: 'Send feedback via our contact page',
    rating: null,
    placeholder: true,
  },
];

/* -------------------------------- FAQs -------------------------------- */

export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: 'Which services does Athan\u2019s Beauty Hub offer?',
    a: 'We offer braces, teeth whitening, teeth scaling, tooth gems and general dental care. Visit our Services page to explore each treatment and what to expect.',
  },
  {
    q: 'How do I book an appointment?',
    a: 'Use the Book Appointment page and tell us your preferred service, date and time. Your request is sent to our team, and we confirm every appointment personally — a submitted request is not confirmed until you hear from us.',
  },
  {
    q: 'Do I need a consultation before treatment?',
    a: 'Yes — most treatments begin with a friendly consultation. We assess your smile, listen to your goals and agree a plan with you before anything begins.',
  },
  {
    q: 'How should I prepare for my appointment?',
    a: 'Arrive a few minutes early, bring a list of anything you want to ask, and let us know about any sensitivity or concerns. For whitening and gem treatments, arrive with freshly brushed teeth.',
  },
  {
    q: 'How much do treatments cost?',
    a: 'Every smile is different, so honest pricing is confirmed at your consultation once we understand what you need. Please contact us and we will guide you.',
  },
  {
    q: 'Can I reach you on WhatsApp?',
    a: 'Yes. Once our WhatsApp line is published on the Contact page, you can message us there for bookings and questions. Until then, please use the booking form.',
  },
  {
    q: 'Where is the studio located?',
    a: 'Our visit address will be published here as soon as it is confirmed. Please contact us and we will gladly direct you.',
  },
  {
    q: 'What are your opening hours?',
    a: 'Our current hours are listed on the Contact page. If you need a time outside these hours, send us a message and we will do our best.',
  },
];

/* -------------------------------- Values ------------------------------- */

export const values: { title: string; text: string }[] = [
  { title: 'Personalized Attention', text: 'Every visit is shaped around you — your smile, your goals, your pace. You are never a number in a queue.' },
  { title: 'Professional Service', text: 'Careful technique, honest advice and high standards in every treatment, from scaling to sparkle.' },
  { title: 'Welcoming Environment', text: 'A calm, beautiful studio where you can relax from the moment you arrive until the moment you leave glowing.' },
  { title: 'Customer-Focused Care', text: 'We listen first. Your comfort, questions and confidence guide everything we do.' },
  { title: 'Beauty & Smile Confidence', text: 'Our work is done when you cannot stop smiling — in the mirror, in photos, everywhere.' },
];

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
];

/** Photography credits (Pexels artists) for the footer credit line. */
export const photoCredits =
  'Mikhail Nilov, Hashtag Melvin, Andrea Piacquadio, Karolina Grabowska, Shiny Diamond, Polina Kovaleva, Gustavo Fring, Kasim H, Cedric Fauntleroy, Max Vakhtbovych via Pexels';

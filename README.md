# Athan's Beauty Hub — Website

Premium luxury dental & beauty website. **Smile • Glow • Be You.**

Stack: React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + Three.js + React Router + Lucide icons.

## Run it

```powershell
cd website
npm install
npm run dev      # development server with hot reload
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build locally (port 4173)
```

Then open the printed local URL in a browser (e.g. http://localhost:5173 for dev, http://localhost:4173 for preview).

## Deploy to Vercel

The project is Vercel-ready (`website/vercel.json` includes the SPA fallback rewrite and
asset caching headers).

- **Option A — dashboard:** push this repo to GitHub, then Vercel → Add New Project → import it.
  Set the **Root Directory** to `website`. Framework auto-detects as Vite.
- **Option B — CLI:** `cd website && npx vercel` (first run links the project, subsequent runs deploy).

After deploy, update `business.siteUrl` in `website/src/data/site.ts` plus the domain in
`website/public/sitemap.xml` and `website/public/robots.txt`, then redeploy.

## Owner's editing guide

Almost everything editable lives in one file: [`website/src/data/site.ts`](website/src/data/site.ts)

- **Contact details, hours, socials, WhatsApp** → `business` object. Set `whatsapp` (digits with
  country code) to activate WhatsApp buttons, the floating chat button and booking-via-WhatsApp.
  Set `phoneHref` (`+234...`) to activate call links.
- **Services** → `services` array (title, tagline, description, benefits, image, accent).
- **Gallery** → `galleryItems` (image, category, title). Drop new photos in `website/public/images/`.
- **Testimonials** → `testimonials`. Replace a placeholder entry and set `placeholder: false`;
  add `rating: 5` only for genuine rated reviews.
- **FAQs** → `faqs`. **Values** → `values`.
- **Domain** → `business.siteUrl`, plus `public/sitemap.xml` and `public/robots.txt`.

Brand logos live in `website/public/logos/` (originals preserved in `Images/Logos/`).
Photography in `website/public/images/` is licensed stock via Pexels (see `photoCredits` in
`site.ts`) and is labelled on-site as illustrative, never as client results.

## Booking architecture

[`website/src/lib/booking.ts`](website/src/lib/booking.ts) defines a `BookingAdapter` interface.
The default `LocalBookingAdapter` validates, stores the request in the browser and returns a
reference. Swap it for an Email/WhatsApp/Database adapter when the backend is ready — the form
(`BookingForm.tsx`) does not change. The form never claims an appointment is confirmed.

## Project layout

```
website/
  index.html            # base SEO + fonts
  public/               # logos, images, robots.txt, sitemap.xml, og-cover.jpg
  src/
    data/site.ts        # ALL editable content (see above)
    lib/booking.ts      # booking adapters + validation helpers
    components/         # Navbar, Footer, BookingForm, ToothScene (3D), Seo, ...
    pages/              # Home, About, Services, ServiceDetail, Gallery, ...
    App.tsx             # router + layout + structured data
    index.css           # design system (Tailwind + custom utilities)
```

## Notes

- All page heroes are dark by design so the transparent navigation works on every route.
- The 3D tooth (`ToothScene`) is lazy-loaded, pauses off-screen, renders statically for
  `prefers-reduced-motion`, and hides gracefully if WebGL is unavailable.
- No prices, credentials, testimonials or business details are invented anywhere — missing
  information renders as clearly marked placeholders.

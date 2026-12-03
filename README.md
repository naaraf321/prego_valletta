# Prego Bar & Grill — Next.js

Production website for Prego Bar & Grill, Valletta, Malta.

## Requirements

- Node.js 20.9 or newer
- npm (the version bundled with your Node.js installation is fine)

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Build and checks

```bash
npm run typecheck
npm run build:local
```

`npm run build` is the production build and intentionally requires the production environment variables described below.

## The one file you normally edit

Open `content/website.ts`. It controls the restaurant details and visible website content, including:

- Restaurant name, phone, address and links
- Opening hours
- Hero text and hero image
- Story section
- Full food menu and prices
- Gallery images, captions and ordering
- Chef section
- Testimonials and platform rating figures
- Booking copy
- Contact labels
- Footer content
- SEO titles and descriptions

The components read from that file automatically.

## Gallery

Edit `website.gallery.images` in `content/website.ts`. Add, remove or reorder image objects. Use descriptive alt text and compressed WebP or AVIF source images where practical.

The gallery is a responsive CSS masonry layout. Images are lazy-loaded and delivered through the Next.js image optimiser. The skeleton is a lightweight static placeholder; it does not delay or replace the actual image request.

## Opening hours

Edit only `website.business.hours` in `content/website.ts`. Contact, Footer and Restaurant structured data share these values.

Current configured hours:

- Mon–Thu: Lunch 11:00–15:00, Dinner 18:00–22:00
- Fri–Sun: Lunch 11:00–15:00, Dinner 18:00–22:30

Verify these hours with the restaurant before launch.

## Tableo

The configured widget URL is:

`https://app.tableo.com/widget/prego-malta`

You can override it with `NEXT_PUBLIC_TABLEO_WIDGET_URL`.

## Production environment

Create `.env.production` using `.env.production.example` as a starting point. Set the real canonical website domain in `NEXT_PUBLIC_SITE_URL`. Do not deploy with the example placeholder domain.

`NEXT_PUBLIC_TABLEO_WIDGET_URL` must be the restaurant's confirmed Tableo booking widget URL. `GOOGLE_SITE_VERIFICATION` is optional and should contain the verification token supplied by Google Search Console.

Then run:

```bash
npm run typecheck
npm run build
npm run start
```

## Performance implementation

- The hero uses one responsive, high-priority Next.js image instead of a wall of eagerly loaded duplicate images.
- Below-the-fold images use lazy loading and responsive image sizes.
- Story and team photography use `next/image`.
- Menu and team sections are Server Components; GSAP has been removed.
- The reveal controller is shared and content remains visible if JavaScript is unavailable.
- The booking and map embeds are lazy-loaded by the browser.
- Reduced-motion preferences are respected.

## Before launch

See `PRODUCTION-CHECKLIST.md`. Confirm the live domain, opening hours, menu prices, booking link, review scores/counts, social profiles, business address and phone number. The values in this project are configuration data and must be checked against the restaurant's current official information.

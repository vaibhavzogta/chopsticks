# Chopsticks · Pan-Asian Dining in Shimla

A world-class, Awwwards-calibre marketing site for **Chopsticks**, a Pan-Asian
restaurant. Warm, editorial, cinematic — engineered to feel like a premium
luxury-hospitality brand and to drive reservations through WhatsApp.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**,
**Framer Motion**, **GSAP**, and **Lenis** smooth scroll.

---

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Production build:

```bash
npm run build
npm run start
```

> Requires Node.js 18.18+ (this project was verified on Node 24).

---

## What's inside

| Section | Highlights |
| --- | --- |
| **Preloader** | Logo + easing progress line, curtain wipe (~2s) |
| **Navbar** | 24px glass blur, transparent → solid on scroll, active-section pill, hide/show on scroll direction, full-screen mobile menu |
| **Hero** | Cinematic animated gradient mesh + morphing blobs, floating food composition, masked line reveal, layered mouse parallax (bg 10 / cards 20 / decor 35px) |
| **Signature Dishes** | Horizontal snap carousel, 3D tilt + glow + lift cards |
| **Story** | Editorial layout, clip-path image reveal, scroll parallax |
| **Menu** | Glass category cards, animated tabs, veg/non-veg leaders, PDF download, full-menu toggle |
| **Stats** | Animated counters (once, easeOutQuart, ~2s) on a warm inset band |
| **Gallery** | Masonry (CSS columns), per-tile scroll zoom (1.2→1), hover reveal |
| **Testimonials** | Dual infinite marquees, pause on hover, GPU transforms |
| **Location** | Google Maps embed + details (hours, address, phone, parking, directions) |
| **Contact** | Large CTA band — Book on WhatsApp + Call |
| **Footer** | Minimal, gold self-drawing divider |
| **Global** | Custom cursor (dot + lagging ring + warm glow), ambient particle canvas (cursor-reactive), floating pulsing WhatsApp button |

Every animation is GPU-accelerated (transform/opacity only), driven by a single
`requestAnimationFrame` loop where relevant, and fully disabled under
`prefers-reduced-motion`.

---

## WhatsApp integration

All reservation CTAs deep-link to:

```
https://wa.me/919816262200?text=Hello%20Chopsticks,%20I'd%20like%20to%20reserve%20a%20table.
```

To change the number or default message, edit `WHATSAPP_NUMBER` / `whatsappUrl()`
in [`lib/utils.ts`](lib/utils.ts).

---

## Using your own photography

The site ships with tasteful stock placeholders (served & optimised by
`next/image`). **If a photo can't be fetched, each image gracefully falls back
to a warm gradient tile with the dish name** — the layout never breaks.

To use the restaurant's own photos:

1. Drop your images into `public/images/` (e.g. `hero-1.jpg`, `momo.jpg`, …).
2. In [`lib/data.ts`](lib/data.ts), replace the URLs in the `images`,
   `signatureDishes[].image`, and `gallery[].src` fields with your local paths,
   e.g. `"/images/hero-1.jpg"`.

That's the single source of truth for all imagery.

---

## Editing content

- **Menu, dishes, testimonials, stats, hours, address** → [`lib/data.ts`](lib/data.ts)
- **Colours / fonts / animation tokens** → [`tailwind.config.ts`](tailwind.config.ts) + [`app/globals.css`](app/globals.css)
- **SEO / metadata / JSON-LD** → [`app/layout.tsx`](app/layout.tsx)
- **Downloadable PDF menu** → regenerate with `node scripts/genpdf.mjs`

---

## Tech & performance notes

- `next/font` self-hosts **Playfair Display** (display) + **Manrope** (sans) with
  `display: swap` — zero layout shift, no external font requests.
- Images use `next/image` with AVIF/WebP, responsive `sizes`, and lazy loading.
- Smooth scroll via **Lenis** on one rAF loop; anchor clicks are intercepted for
  buttery scroll-to.
- Restaurant **JSON-LD**, Open Graph, Twitter cards, `robots.ts`, `sitemap.ts`.
- Production build is fully static (SSG).

---

## Colour palette

| Token | Value |
| --- | --- |
| Background | `#F7F3EE` |
| Surface | `#FDFBF8` |
| Primary | `#3A2C24` |
| Accent | `#8B5E3C` |
| Secondary | `#C7A17A` |
| Muted | `#6E6258` |

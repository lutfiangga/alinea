# ALINEA — Reformer Pilates Studio

Bilingual (EN / ID) marketing site and class booking for ALINEA, a small-group reformer Pilates studio in Senopati, Jakarta.

<p align="center">
  <img src="docs/preview-desktop.webp" alt="ALINEA homepage on desktop" width="72%" />
  &nbsp;
  <img src="docs/preview-mobile.webp" alt="ALINEA homepage on mobile" width="21%" />
</p>

## Stack

- [Astro 7](https://astro.build) (static output) with React 19 islands
- TypeScript 7
- Tailwind CSS 4
- GSAP for the two pinned scroll sections; everything else animates with CSS scroll-driven animations

## Getting started

Requires Node 22.23+ and [Bun](https://bun.sh).

```sh
bun install
bun run dev        # http://localhost:4321
```

| Script            | What it does                                  |
| ----------------- | --------------------------------------------- |
| `bun run dev`     | Dev server with HMR                           |
| `bun run build`   | Production build to `dist/`                   |
| `bun run preview` | Serve the production build locally            |
| `bun run check`   | Type-check with `tsc`                         |
| `bun run test`    | Unit tests for booking/pricing logic          |

## Configuration

| Env var    | Default                            | Used for                                                     |
| ---------- | ---------------------------------- | ------------------------------------------------------------ |
| `SITE_URL` | `https://alinea.kuntjonghouse.com` | Canonical URLs, hreflang, sitemap, `robots.txt`, `llms.txt`, JSON-LD |

Copy `.env.example` to `.env` for local overrides (`bun run` loads it), or set `SITE_URL` in your host or CI.

## Project structure

```
src/
├── pages/            index.astro (EN), id/index.astro (ID), robots.txt, llms.txt
├── layouts/          Layout.astro: <head>, meta tags, fonts, JSON-LD
├── components/
│   ├── Home.astro    Composes the page, optimizes images, builds structured data
│   ├── *.tsx         React sections (static, or hydrated where interactive)
│   └── FaqSection.astro
├── utils/
│   ├── i18n.ts       All EN / ID copy
│   ├── faq.ts        FAQ copy (rendered on the page + FAQPage schema + llms.txt)
│   ├── studioLogic.ts  Classes, plans, pricing, validation, WhatsApp links
│   └── bookingStore.ts Shared state between React islands
└── styles/global.css Theme tokens and scroll-driven animations
```

### How hydration is split

| Component                       | Directive        | Why                                    |
| ------------------------------- | ---------------- | -------------------------------------- |
| Hero, Apparatus, FAQ, Footer    | none (HTML only) | No interactivity needed                |
| Navbar, BookingModal            | `client:idle`    | Mobile drawer, booking form            |
| Kinetic, Atmosphere             | `client:visible` | GSAP pinned scroll                     |
| Schedule, Membership            | `client:visible` | Filters, cadence toggle, reservations  |

Trial CTAs render as plain WhatsApp links, so booking still works before (or without) JavaScript; once hydrated they open the booking form instead.

## SEO, GEO & AEO

- Static locale routes `/` and `/id/` with `hreflang`, canonical URLs and an i18n sitemap
- JSON-LD: `ExerciseGym` (address, hours, offers), `WebSite`, `WebPage`, `FAQPage`
- A visible FAQ with short, quotable answers
- `/llms.txt` summary for AI assistants
- Open Graph / Twitter cards with a generated 1200×630 image
- WebP images at multiple widths via `astro:assets`, self-hosted fonts with preload

Lighthouse on the local production build: **100** for Performance, Accessibility, Best Practices, SEO and Agentic Browsing (mobile and desktop).

## Booking flow

Bookings go to the studio on WhatsApp (`wa.me`). There is no backend: reservations update the schedule in the browser session only.

---

Powered by [Kuntjonghouse](https://kuntjonghouse.com)

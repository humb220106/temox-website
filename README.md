# Temox Services Limited — Website

A multi-page Next.js (App Router, TypeScript, Tailwind CSS v4) site for
TEMOX SERVICES LIMITED, an Abuja-based multi-disciplinary engineering and
services company.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000. This project needs an internet connection
the first time you run `npm run dev` or `npm run build`, since the Space
Grotesk and IBM Plex Sans fonts are fetched from Google Fonts at build time
and then self-hosted.

## Pages

- `/` — Home
- `/about` — About Us
- `/services` — Services hub
- `/services/[slug]` — One reusable template covering all 7 divisions
  (electrical-installation, solar-energy-inverters, elv-security-systems,
  hotel-automation, fabrication-works, logistics, real-estate)
- `/projects` — Filterable project/portfolio gallery
- `/contact` — Contact form + details + map

## Structure

- `app/` — routes (App Router)
- `components/` — shared UI (Header, Footer, cards, form, icons, etc.)
- `data/` — editable content: `services.ts`, `projects.ts`,
  `testimonials.ts`, `site.ts` (company name, address, phone, stats)

## Before this goes live

- **Photography.** Every image slot currently renders as a labelled
  placeholder (`FieldFrame` component) styled to match the brand, instead
  of stock photography — swap these for real project/site photos. Search
  for `FieldFrame` and `<FieldFrame` to find every spot.
- **Contact form.** `components/ContactForm.tsx` currently just shows a
  success state on submit with no backend — wire it up to an API route,
  email service, or form provider before launch.
- **Testimonials.** The quotes in `data/testimonials.ts` are placeholder
  copy — replace with real client quotes when available.
- **Map embed.** `data/site.ts` uses a no-API-key Google Maps embed URl
  keyed to "Dakwo District, Abuja" — swap in the exact address/place for a
  precise pin.
- **Social links** in `data/site.ts` currently point to `#` — add real
  profile URLs.

## Design system

- Colors, fonts and the blueprint-grid/corner-tick motif are defined in
  `app/globals.css` (Tailwind v4 `@theme`) — navy `#0B2545`, cyan
  `#1E88E5`, amber `#F0A202` for CTAs, on a cool off-white background.
- Fonts: Space Grotesk (headings) + IBM Plex Sans (body), loaded via
  `next/font/google` in `app/layout.tsx`.

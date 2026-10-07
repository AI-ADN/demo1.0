# PROJECT.md — Onsite design (AI consultancy landing, concept B)

## Business

An AI-powered digital consultancy that sells four services to businesses of any size:

1. Web design / development
2. Integrations (Google Maps, automated emails, calendars, forms)
3. E-commerce development
4. AI chatbots

Primary conversion: **contact by any channel** — WhatsApp, booking a call, email or the contact form.

## Source of direction

- Visual reference: `references/image.png` (provided by the client). It defines the hero: a dark monochrome studio,
  a top spotlight on a reflective floor, a glass video frame with a play button, a pill navigation
  (Servicios / Nosotros / Contacto) and a bottom bar with the four services.
- Same consultancy as `../design-concept`; this is an alternative visual concept.

## Assumptions (carried over from `design-concept`, not re-confirmed for this folder)

- Brand name is a placeholder (`Lumen`, flagged with `isPlaceholderBrand`). The logo is the two-overlapping-squares mark from the reference.
- Bilingual ES (default) / EN.
- No testimonials, client logos, stats or awards (none exist yet — never invent them).
- Contact channels come from env vars; channels without a value render as "Por configurar".

## Design decisions

- Strict monochrome: black, white and greys only. No accent color.
- Typography: Figtree Variable (geometric sans close to the reference).
- Hero video generated with Higgsfield (Seedance 2.5, 5 s, 480p, 21:9, no audio, 15 credits).
  Story: floating glass panels assemble into a store, a chat and a map connected by light.
  File: `public/hero.mp4` (~240 KB) + posters `hero-poster-start.jpg` / `hero-poster-end.jpg`.
- Motion "hooks":
  - Load: the spotlight turns on, the headline comes into focus word by word, the video frame tilts up into place, the services bar staggers in.
  - Video: autoplay muted after the entry animation; plays once, holds the connected frame, fades to black and restarts (no visible loop jump). When the icons connect, the services bar icons glow in sequence.
  - Scroll: the video frame expands to full-bleed while the copy blurs away (sticky hero).
  - Services: sticky stacking cards (desktop) with looping UI demos.
  - About: statement brightens word by word with scroll.
  - Mouse: subtle 3D tilt on the video frame.
- Reduced motion: no autoplay (end poster + click-to-play), no sticky/scroll effects, static demos.

## Technical

- React 19 + Vite + TypeScript + Tailwind v4 + `motion` + Phosphor icons. No backend.
- Reused from `design-concept`: i18n provider, contact form + service, analytics `track()`, business config, demos (recolored to monochrome).
- Env vars: see `.env.example` (`VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`, `VITE_BOOKING_URL`, `VITE_CONTACT_ENDPOINT`).

## Open questions

- Final brand name, domain and logo.
- Real contact channels and form endpoint.
- Whether to produce a higher-resolution (720p/1080p) final video for launch.
- Which of the two concepts (`design-concept` vs `onsite-design`) moves forward.

# PROJECT.md — Onsite design (Lumen, concept B)

## Business

Lumen is a digital studio for businesses that need to digitalize, from a first landing page to an online store,
lead management or automated internal processes. It is still landing its first clients.

Four services (public names, ES):

1. Diseño y desarrollo web — landing pages and websites.
2. Integraciones y automatización — connected tools, lead flows, bookings, notifications.
3. E-commerce — Shopify stores (design, implementation, improvements).
4. Inteligencia artificial para tu negocio — assistants with clear limits and human handoff.

Primary conversion: **contact by any channel** (WhatsApp, booking a call, email or the contact form).
Primary CTA: "Hablemos de tu proyecto". Secondary: "Explorar servicios".

## Confirmed copy (from the owner, 2026-10-21)

- Hero headline "Tu negocio, conectado de principio a fin." with the confirmed description and CTAs.
  "Tu visión. Una experiencia extraordinaria." survives only as a secondary brand line.
- Services intro: "Nos especializamos en diseño, desarrollo y automatización según tus objetivos."
- Service titles, descriptions and highlight lists as provided. The AI card has no confirmed description; the
  previous one was kept per the instruction not to modify sections the brief did not include.
- Process: six stages (Entendemos tu negocio → … → Medimos y evolucionamos). Ongoing support, maintenance and
  improvements are defined per project or plan; never promise unlimited support.

## Content rules

- No testimonials, client logos, stats, certifications, finished projects or guaranteed results.
- Demos and use cases are labelled "Ejemplo ilustrativo" / "Ejemplo de flujo" / "Conversación de ejemplo".
  The sample business across demos is the fictional coffee roaster "Casa Tueste".
- Service pages separate **initial scope** from **possible extensions**; extensions are quoted separately.
- No target city and no canonical URLs until a real domain exists.
- No em dashes or decorative eyebrows in new copy.

## Structure and routes

| Route | Content |
| --- | --- |
| `/` | Hero, services (4 cards with demo + link), Nosotros / Cómo trabajamos, contact |
| `/diseno-web` | Service page: landing page anatomy |
| `/automatizacion` | Service page: manual vs connected request comparison |
| `/ecommerce` | Service page: purchase journey from home to Shopify checkout |
| `/inteligencia-artificial` | Service page: how the assistant answers, proposes a next step or hands off |
| anything else | 404 with links to home and services |

Each service page: breadcrumb, H1 + lead + live demo, needs checklist, initial scope vs extensions, a
service-specific illustrative block, three use cases, process + deliverables, FAQ, related services, contact
(form preselects the service).

## Design decisions

- Dark, minimal, Figtree Variable. One discreet accent `--color-accent: #9fe3c9` for completed states and
  initial-scope markers (the earlier strict-monochrome rule was relaxed by the owner's brief).
- Services use sticky stacking cards on scroll (owner preference): each card pins, the next slides over it and
  the covered card recedes and dims. All cards are text left, demo right. Stacking only runs at ≥1024px wide
  and ≥760px tall without reduced motion; otherwise the cards are a normal list. Native scroll, no hijacking.
- Ecommerce demo: collection → product → cart → processing payment → order confirmed.
- AI demo: the assistant offers Saturday times, the customer picks one and the appointment is booked
  (owner preferred the booking conversation over the recommendation/handoff one).
- Demos run one sequence, hold the final state and expose pause / replay. With reduced motion they render the
  final state statically.
- Integrations demo: one sample request moving through five stages (form, CRM, calendar, email, team chat);
  horizontal in wide containers, vertical on narrow ones (container queries); vertical in the home cards.
- Hero background: Canvas 2D connectivity globe (`HeroEcosystem`); the services rail links presence, operations,
  sales and support.

## Technical

- React 19 + Vite + TypeScript + Tailwind v4 + `motion` + Phosphor icons. No backend.
- Routing: small custom router (`src/router.tsx`, `src/config/routes.ts`) with real paths, hash scrolling and
  back/forward scroll restoration. Title, description and OG tags update per route and language.
- Build emits `dist/<route>/index.html` and `dist/404.html` with Spanish metadata (Vite plugin in
  `vite.config.ts`), so static hosts serve real URLs without rewrite rules.
- Content: `src/i18n/content.ts` (site) and `src/i18n/servicePages.ts` (service pages), both ES / EN.
- Env vars: see `.env.example` (`VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`, `VITE_BOOKING_URL`, `VITE_CONTACT_ENDPOINT`).

## Open questions

- Final brand name, domain and logo (then canonical URLs, sitemap and OG image).
- Real contact channels and form endpoint.
- Owner review of the AI card description and the service page copy (scope lists, FAQs, examples).
- Whether "Casa Tueste" is acceptable as the recurring sample business.
- Which of the two concepts (`design-concept` vs `onsite-design`) moves forward.

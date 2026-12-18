# STATE.md

## 2026-12-18 (web service options)

- Added a bilingual four-option comparison on the web service page at #tipos-web. The dental clinic is an illustrative example. Existing #alcance links remain valid.


## 2026-12-18 (local commercial and responsive update)

- Service cards pin after their content is readable at any viewport size, except with reduced motion. Mobile navigation links to services, studio, process and FAQ.
- ES/EN home now covers four differentiators, training and scoped support. Each service explains a possible acceptance test and estimate factors. No fixed rates or deadlines.
- Brand work is proposal only. The public concept note is omitted, the internal placeholder flag remains. Confirm commercial terms and identity before launch. No contact, portfolio or deployment changes.

## 2026-12-15 (bilingual service and search update)

- Added a goal selector, fifth service, animated project timeline and booking examples and home FAQ.
- Spanish is the default. English lives under /en/. Language changes keep form state and the current page.
- npm run build now produces 12 static pages plus 404, structured data, language alternates, OG images and sitemap.
- Keep placeholder identity and contact configuration pending. Do not treat illustrative demos as client work.
- Before launch, verify SITE_URL and the live sitemap, finish contact channels and review portfolio material.
  No deployment, tracking account or Search Console property was configured in this session.


## 2026-10-21 (home services feedback)

### Completed
- Restored sticky stacking service cards. Cover progress is measured per card (from a sentinel where the next
  card starts), so the active card is never dimmed early. Hero rail anchors land each card at its pinned position.
- All cards text left / demo right; flow demo vertical and compacted (tool + result on one line).
- Ecommerce demo gains a "Pago" step: processing payment, then order confirmed with receipt note.
- AI demo back to the appointment booking conversation (time chips, booked-appointment card), ES / EN.

### Verified
- `npm run build` passes. Browser at 1440×900, 1280×760 (stacked; no card or demo overflow, anchors land
  correctly) and 390px (plain list, no horizontal overflow). Ecommerce sequence order checked in the DOM.

### Not verified
- Stacking on real Safari / trackpad momentum scrolling.

## 2026-10-21 (services, routes and demos)

### Completed
- New hero copy, services intro and four-service structure (web, integrations, ecommerce, ai) in ES / EN.
- Services section: flowing cards (no sticky stacking), 4 points each, demo, descriptive link to the service page.
- Four service pages (`ServicePage.tsx` + `ServiceFeature.tsx`, copy in `servicePages.ts`) and a 404 page.
- Demos rebuilt: `FlowDemo` (request flow, replaces the hub diagram), `WebDemo`, `EcommerceDemo`, `AiDemo`, all
  driven by the one-pass `useSequence` with pause / replay.
- "Cómo trabajamos" expanded to six stages with the support-scope note.
- Client-side router, per-route metadata, and static HTML per route at build time.

### Verified
- `npm run build` (tsc + vite) passes.
- Browser (production preview), desktop 1350px and mobile 390px: all four service pages, home and 404.
- No horizontal overflow on any route in ES or EN at 390px; exactly one H1 per page.
- Card link → service page lands at top with new title; back restores scroll; breadcrumb `/#servicios` lands
  below the fixed header; language toggle updates title, H1, description and `lang`.
- Reduced motion: demos show their final state without controls.
- FAQ `details` open; no console errors during navigation.

### Fixed during QA
- Ecommerce demo widened; product tiles shortened so cards no longer clip.
- Flow demo request detail no longer truncates on narrow containers.
- Tightened section spacing on service pages; step titles use `text-pretty`.

### Not verified
- Keyboard focus by real Tab presses (the embedded browser did not route keys to the page). The global
  `:focus-visible` outline exists; check manually.
- Real devices and Safari.

### Issues
- JS bundle ~585 KB (173 KB gzip) triggers Vite's size warning; consider lazy-loading service pages or demos.
- Vite warns that `configLoader: 'native'` will require explicit extensions for the `src/` imports used by
  `vite.config.ts`; harmless today.
- `HeroVideo.tsx` is still unused; its i18n labels were restored so it compiles.

### Next
- Owner review of copy and scope (see PROJECT.md open questions).
- Configure contact channels when available; add sitemap / canonical once the domain exists.

## 2026-10-06 (globe)

### Completed
- Replaced the hero SVG modules with a Canvas 2D connectivity globe in `HeroEcosystem.tsx`: Fibonacci-distributed nodes projected in 3D (Y rotation + tilt + perspective), nodes flow pole-to-pole along the surface, proximity links recomputed per frame with distance/depth fade, radial data beams with travelling pulses.
- Same component props, so `Hero.tsx` (layout, scroll zoom, cursor parallax, services bar glow) is unchanged.
- Verified at 1440×900 and 390×844, reduced motion (static frame), CTA hit-testing, `aria-hidden` + `pointer-events: none`.

### Decisions
- Canvas 2D instead of WebGL/Three: ~1k links at ~0.25 ms per frame; no new dependency.
- Loop pauses when off-screen or tab hidden; DPR capped at 1.5 on mobile, 2 on desktop; node count 230/320/420 by width.
- Removed the now-unused `hero.ecosystem.label` i18n key.

- Removed the hero scroll transition entirely (no sticky stage, zoom or copy fade) at the user's request; hero is a plain `min-h-svh` section. Cursor parallax kept.

### Issues
- Motion's `useReducedMotion` only applies a reduced-motion change after a reload, not live mid-session.

## 2026-10-06

### Completed
- Replaced hero video with `HeroEcosystem`: full-viewport SVG scene (web, e-commerce, chatbot, integrations modules + animated light connections), subtle cursor parallax, scroll zoom, reduced-motion static composition.
- Hero copy and CTAs overlay the scene; services bar still lights icons when connections complete.
- Removed hero poster preload from `index.html` (no video in hero).

### Decisions
- Kept `HeroVideo.tsx` in repo unused; hero no longer loads `/hero.mp4`.
- Monochrome glass panels + vignette for headline legibility without changing site typography or header.

### Next
- Visual QA on real devices; remove or archive unused hero video assets if desired.

## 2026-10-05

### Completed
- Scaffolded React 19 + Vite + Tailwind v4 + motion project (`npm run dev`, `npm run build`).
- Generated the hero video with Higgsfield (job `173c624c-6464-40a0-93a4-8c13fc17cb4b`, 15 credits) and extracted posters with a Swift/AVFoundation script (no ffmpeg on this machine).
- Built the landing: Header (pill nav), Hero (spotlight + video frame + scroll expansion + services bar), Services (stacking cards with demos), About/Nosotros (scroll-lit statement + process), Contact (channels + form), Footer.
- Verified in browser: 1440×900, 893×660, 390×844, reduced motion, ES/EN toggle, click targets. Production build passes.

### Decisions
- Copied reusable modules from `design-concept` instead of extracting a shared package (second occurrence; extract on the third).
- Demos recolored via the `tone-*` grey scale (renamed from `lilac-*`).
- Hero frame width uses container query units (`cqw/cqh`) so the whole hero fits one viewport at any height.

### Issues
- Chrome drops hit-testing on children of the video frame when it uses `overflow:hidden` + rounded corners inside the transformed hero; using `clip-path: inset(0 round …)` instead.
- Background CDP screenshots can show stale frames; verify state via `Runtime.evaluate`.

### Next
- Replace placeholder brand and configure contact env vars.
- Optionally regenerate the video at 720p for launch; add OG image at 1200×630 and a sitemap once the domain exists.

- Lenis smooth wheel and anchor scrolling, native touch and reduced-motion fallback.

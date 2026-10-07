# STATE.md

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

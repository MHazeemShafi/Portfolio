# AGENTS.md — Portfolio Project Rules

## Hazeem Shafi Portfolio v5
**Stack:** React 19 · Vite 8 · Pure CSS · GSAP · Lenis · No Tailwind

---

## Vercel Web Interface Guidelines Compliance

### HTML & Semantics
- Use semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<aside>`, `<dl>`, `<dt>`, `<dd>`.
- Each section must have a unique `id` and an associated heading for navigation.
- Heading hierarchy: one `<h1>` per page (hero name). Sections use `<h2>` section headings. Cards use `<h3>`.
- All `<img>` must have descriptive `alt` text. Decorative images use `alt=""` and `aria-hidden="true"`.
- Buttons that contain only an icon must have `aria-label`.
- Links that open in new tab must have `rel="noreferrer"` and visually indicate external.

### Accessibility
- Minimum contrast: 4.5:1 for body text, 3:1 for large text (≥24px or ≥18.67px bold).
- Background `var(--bg-page)` = `#F5F3EE` with `var(--text-primary)` = `#20211F` → ✅ AAA.
- Background `var(--bg-page)` with `var(--text-secondary)` = `#686963` → ✅ AA.
- All interactive elements must have visible `:focus-visible` outline (currently `2px solid var(--accent-blue)`).
- Keyboard navigation must work for all interactive elements: nav links, carousel controls, certificate buttons, modal close.
- Touch targets: minimum 44×44px (all buttons use `min-height: 44px`).
- Skip link present and functional.
- Modal must trap focus (or at minimum close on `Escape` and return focus to trigger).
- Carousels must support `aria-roledescription="carousel"` and `aria-label` on each slide.

### Performance
- Images below the fold use `loading="lazy"`.
- Project screenshots in `src/assets/projects/` are bundled and hashed by Vite for cache busting.
- Certificate images in `/public/certificates/` are served as static assets — paths must be lowercase and match exactly on the case-sensitive Vercel filesystem.
- Fonts loaded via Google Fonts with `display=swap` to prevent FOIT.
- No unnecessary dependencies.
- GSAP timelines and ScrollTrigger instances are cleaned up in every `useEffect` return.
- Lenis and GSAP RAF integration cleaned up in `useLenis.js` hook.
- `prefers-reduced-motion` respected in all animations.

### Animation
- Do NOT set `scroll-behavior: smooth` on `html` — Lenis handles smooth scrolling.
- Avoid conflicting `window.scrollTo({ behavior: "smooth" })` — use Lenis when available.
- GSAP `ScrollTrigger.once: true` to prevent re-firing on upward scroll.
- Ticker pauses on hover (`.ticker:hover .ticker-track { animation-play-state: paused; }`).
- All animations: transform + opacity only (GPU-composited).

### Responsive Design
- Mobile-first within each section. All sections render correctly from 360px to 1920px.
- No horizontal overflow at any breakpoint.
- Carousels fall back to accessible vertical lists if CSS fails.
- Touch targets maintained on mobile.
- Safe area insets respected (`padding-inline: var(--container-pad)` uses `clamp()`).

---

## Content Rules
- **No fabricated content:** No fake stats, testimonials, client logos, awards, or proficiency bars.
- Projects come from `src/data/projects.js` — the single source of truth.
- Certificates come from `src/data/certificates.js` — the single source of truth.
- Project carousel and certificate carousel use their own independent datasets. Never mix them.
- NexSight name confirmed from repository inspection (not NyxVision).
- GitHub Analyzer is a verified project at github.com/MHazeemShafi/github-profile-analyzer.

## Certificate Image Conventions
- All certificate images live in `/public/certificates/`.
- Filename must be lowercase and match the `image` field in `certificates.js`.
- When adding a new certificate, add the image to `/public/certificates/` and update `src/data/certificates.js` only.
- Do not edit individual carousel or grid components to add a new certificate.

## Component Rules
- `DepthCarousel` is used twice: once for projects (`instanceId="projects"`), once for certificates (`instanceId="certificates"`). They are entirely separate instances with separate state.
- `ScrollExpand` is used once on the featured AirMesh project image.
- `RippleDistortion` is used on the AirMesh project card inside the carousel.
- Do not apply RippleDistortion globally.
- Do not add autoplay to either carousel.

## CSS Architecture
- Design tokens in `src/styles/variables.css`.
- Global styles in `src/styles/global.css`.
- Both imported in `src/main.jsx`.
- No Tailwind, no CSS Modules, no inline `<style>` tags in components.
- Use CSS custom properties for all colors, fonts, spacing, and radius.

## Git Conventions
- One commit per meaningful feature (not one commit per file).
- Commit messages follow conventional commits format: `feat:`, `fix:`, `chore:`, `docs:`.
- Do not commit `node_modules`, `dist`, or `.env` files.

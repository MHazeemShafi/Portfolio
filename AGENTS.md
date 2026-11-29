# AGENTS.md — Hazeem Shafi Cosmic 3D Portfolio

**Stack:** React 19 · Vite 8 · Three.js · @react-three/fiber v9 · @react-three/drei v10 · GSAP + ScrollTrigger · Lenis · Pure CSS (No Tailwind)

---

## Vercel Web Interface Guidelines Compliance

### HTML & Semantics
- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<dl>`, `<dt>`, `<dd>`.
- Single `<h1>` in Hero (`Hazeem Shafi`). Major sections use `<h2>`. Entries/cards use `<h3>`.
- All `<img>` elements have descriptive `alt` text; decorative SVGs and background `<Canvas>` wrappers use `aria-hidden="true"`.
- Icon-only buttons include `aria-label`. External links include `target="_blank" rel="noreferrer"`.

### Accessibility
- High-contrast text on `#04060c` cosmic background (`#f4f6fb` primary, `#9ca8bd` secondary).
- Visible `:focus-visible` outline (`2px solid #4d8dff`).
- Minimum `44×44px` touch targets on all interactive buttons, links, filter pills, and icon buttons.
- Skip link (`#main-content`) present and functional.
- Mobile nav drawer and project detail overlay close on `Escape` and restore focus to the triggering element.
- Skills Constellation provides a toggleable **Accessible List** view and screen-reader mirror.
- Project Planetary Showcase provides keyboard-accessible planet selector buttons alongside the 3D scene.

### Performance & WebGL
- Persistent background starfield (`SpaceScene`) uses a single `THREE.Points` BufferGeometry with adaptive DPR and reduced particle count on mobile (`< 768px`).
- Below-the-fold 3D scenes (`ProjectScene`, `SkillsScene`) are lazy-loaded via `React.lazy` + `Suspense`.
- All Three.js geometries, materials, and procedural textures are disposed on unmount.
- WebGL capability check (`isWebGLAvailable()`) renders static cosmic fallbacks when WebGL is unavailable.
- `prefers-reduced-motion` pauses continuous animations and disables smooth-scroll hijacking.
- `scroll-behavior: auto` on `html` so Lenis owns smooth scrolling without conflict.

---

## Content Rules
- **Verified identity only:** Hazeem Shafi · P.A. College of Engineering (B.E. CSE 2025–2029) · GHSS Paravanadukam (High School 2024–2025).
- **Verified projects only:** `AirMesh`, `PixelShrink`, `NexSight` in `src/data/projects.js`.
- **Excluded content (must not exist):** Certificates section/carousel, Reports section, GitHub Profile Analyzer project, fabricated employment history, testimonials, or fake skill progress bars.
- **Embed Thon:** Presented as a genuine hackathon achievement in Education & Experience and as AirMesh project context.
- **Portrait:** `public/images/profile.jpg` rendered at `/images/profile.jpg`.
- **Textures:** Local NASA/Three.js planetary textures in `public/textures/earth/` and `public/textures/planets/` (lowercase paths for case-sensitive Vercel filesystem).

---

## Git Conventions
- Conventional commits (`feat:`, `fix:`, `chore:`, `docs:`).
- Never commit `node_modules`, `dist`, or `.env`.

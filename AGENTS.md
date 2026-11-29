# AGENTS.md — Hazeem Shafi Cosmic 3D Portfolio

**Stack:** React 19 · Vite 8 · Three.js · @react-three/fiber v9 · @react-three/drei v10 · GSAP + ScrollTrigger · Lenis · Pure CSS (No Tailwind)

---

## Vercel Web Interface Guidelines Compliance

### HTML & Semantics
- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<dl>`, `<dt>`, `<dd>`.
- Single `<h1>` in Hero (`Hazeem Shafi`). Major sections use `<h2>`.
- All `<img>` elements have descriptive `alt` text; decorative SVGs and background `<Canvas>` wrappers use `aria-hidden="true"`.
- Icon-only buttons include `aria-label`. External links include `target="_blank" rel="noreferrer"` or `rel="noopener noreferrer"`.

### Accessibility
- High-contrast text on `#04060c` cosmic background (`#f4f6fb` primary, `#9ca8bd` secondary).
- Visible `:focus-visible` outline (`2px solid #4d8dff`).
- Minimum `44×44px` touch targets on all interactive buttons, links, filter pills, and icon buttons.
- Skip link (`#main-content`) present and functional.
- Mobile nav drawer closes on `Escape` and restores focus to the triggering element.
- Skills Constellation provides a toggleable **Accessible List** view and screen-reader mirror.
- Project Planetary Showcase provides accessible repository `<a>` links alongside the 3D planets for keyboard and touch users.

### Performance & WebGL
- Persistent `SpaceScene` hosts the continuous `THREE.Points` starfield and Hero Earth + Satellite on a shared camera driven by a scrubbed GSAP ScrollTrigger timeline (`Hero` -> `About`).
- Below-the-fold 3D scenes (`ProjectScene`, `SkillsScene`) are lazy-loaded via `React.lazy` + `Suspense`.
- All Three.js geometries, materials, and procedural/ring geometries are disposed on unmount.
- WebGL capability check (`isWebGLAvailable()`) renders static cosmic fallbacks when WebGL is unavailable.
- `prefers-reduced-motion` pauses continuous animations and disables smooth-scroll hijacking.
- `scroll-behavior: auto` on `html` so Lenis owns smooth scrolling without conflict.

---

## Third-Party Assets & Component Adaptations
- **Planetary Textures (`public/textures/planets/`):** `2k_mars.jpg`, `2k_neptune.jpg`, `2k_saturn.jpg`, `2k_saturn_ring_alpha.png` from Solar System Scope (CC BY 4.0: https://www.solarsystemscope.com/textures/).
- **Earth Textures (`public/textures/earth/` & `moon_1024.jpg`):** Three.js / NASA public planetary texture maps.
- **Target Cursor (`src/components/ui/TargetCursor.jsx`):** Adapted from React Bits Target Cursor (https://reactbits.dev/animations/target-cursor) using GSAP `quickTo` and delegated `.cursor-target` corner snapping; disabled on coarse pointers and `prefers-reduced-motion`.

---

## Content Rules
- **Verified identity only:** Hazeem Shafi · P.A. College of Engineering (B.E. CSE 2025–2029) · GHSS Paravanadukam (High School 2024–2025).
- **Verified projects only (Planets only — no screenshots, no modals):** `AirMesh`, `PixelShrink`, `NexSight` in `src/data/projects.js`. Clicking a planet opens its GitHub repository directly.
- **Experience Constellation:** Only verified education (`P.A. College of Engineering`, `GHSS Paravanadukam`) — no Embed Thon, no fabricated employment.
- **Excluded content (must not exist):** Certificates section/carousel, Reports section, GitHub Profile Analyzer project, traditional opaque footer, project screenshots in showcase, fake testimonials, or skill progress bars.
- **Portrait:** `public/images/profile.jpg` rendered at `/images/profile.jpg`.

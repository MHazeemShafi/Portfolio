<div align="center">

# Hazeem Shafi — Personal Portfolio

A scroll-led 3D portfolio that follows one continuous journey: an asteroid approaches Earth, a small dinosaur runs through a changing world, and each chapter reveals a part of the developer's work.

[Live Website](https://hazeemshafi.vercel.app/) · [GitHub Profile](https://github.com/MHazeemShafi)

<br />

![React](https://img.shields.io/badge/React_19-0A0F1C?style=flat-square&logo=react&logoColor=61DAFB)
![Three.js](https://img.shields.io/badge/Three.js-0A0F1C?style=flat-square&logo=threedotjs&logoColor=FFFFFF)
![Vite](https://img.shields.io/badge/Vite_8-0A0F1C?style=flat-square&logo=vite&logoColor=646CFF)
![GSAP](https://img.shields.io/badge/GSAP_3-0A0F1C?style=flat-square&logo=greensock&logoColor=88CE02)
![CSS3](https://img.shields.io/badge/Pure_CSS-0A0F1C?style=flat-square&logo=css3&logoColor=4D8DFF)
![Vitest](https://img.shields.io/badge/Vitest-0A0F1C?style=flat-square&logo=vitest&logoColor=6E9F18)
![ESLint](https://img.shields.io/badge/ESLint-0A0F1C?style=flat-square&logo=eslint&logoColor=4B32C3)
![Vercel](https://img.shields.io/badge/Vercel-0A0F1C?style=flat-square&logo=vercel&logoColor=FFFFFF)

</div>

---

## Technology Stack

| Category | Technology | Role in Project |
|---|---|---|
| **Frontend Framework** | [React 19](https://react.dev/) & [React DOM](https://react.dev/) | Component architecture, `React.lazy` + `Suspense` scene splitting, and `createPortal` overlays |
| **Core Languages** | JavaScript (ES Modules), JSX, HTML5 | Application logic, declarative 3D/UI components, and semantic landmark structure |
| **3D Graphics & Rendering** | [Three.js](https://threejs.org/) | WebGL scene graph, `BufferGeometry`, `Points`, custom GLSL `ShaderMaterial`, and planetary meshes |
| **React 3D Renderer** | [React Three Fiber](https://r3f.docs.pmnd.rs/) | Declarative Three.js `<Canvas>`, frame-loop updates (`useFrame`), and camera/viewport sizing (`useThree`) |
| **3D Helpers** | [Drei](https://drei.docs.pmnd.rs/) | Texture loading (`useTexture`), 3D-projected DOM labels (`Html`), and constellation edge rendering (`Line`) |
| **Animation & Scroll** | [GSAP](https://gsap.com/) + `ScrollTrigger` | Scrubbed forward camera journey timeline, viewport section reveals, and `quickTo` cursor snapping |
| **Smooth Scrolling** | [Lenis](https://lenis.darkroom.engineering/) | Inertial smooth scrolling synchronized with GSAP `ScrollTrigger` |
| **Styling System** | Pure CSS | Custom CSS design tokens, fluid `clamp()` scales, responsive breakpoints, and accessibility states |
| **Build Tooling** | [Vite 8](https://vite.dev/) & `@vitejs/plugin-react` | Module bundling and Rolldown manual vendor chunking (`three`, `@react-three`, `gsap`/`lenis`) |
| **Code Quality & Testing** | [ESLint 10](https://eslint.org/) & [Vitest](https://vitest.dev/) | Static code/hook analysis (`eslint-plugin-react-hooks`) and dataset validation tests |
| **Deployment** | [Vercel](https://vercel.com/) | Production hosting at [hazeemshafi.vercel.app](https://hazeemshafi.vercel.app/) |

---

## 3D and Visual Technologies

- **Earth & Distant Planets:** Built with `Three.js` sphere geometries, surface diffuse/normal/specular maps, animated cloud layers, and custom GLSL Fresnel atmospheric rim shaders (`EarthGlobe` and `DistantPlanets`).
- **Photographic Starfield:** GPU-accelerated `THREE.Points` particle system (`5,800` desktop / `2,200` mobile stars) using a power-law size distribution, restrained astronomical color palette, crisp pinpoint falloff shader, and infinite Z-corridor depth wrapping.
- **Milky Way Dust & Sensor Grain:** Procedural 4-octave FBM GLSL shader backdrop (`MilkyWayDust`) rendering faint diagonal dust bands, dark rifts, and static fine photographic grain behind the starfield.
- **User-Controlled 4-Way Parallax:** Vertex-shader depth parallax driven by pointer and touch coordinates that smoothly returns to neutral when idle, keeping Earth independent of pointer movement.
- **Scroll-Driven Camera Journey:** `ForwardCameraRig` interpolates the shared scene camera along the `-Z` axis via GSAP `ScrollTrigger`, flying past Earth's northern limb into deep space.
- **Coordinated Initial Reveal:** Multi-stage WebGL and CSS opacity reveal transitioning from deep-space darkness to starfield, Earth and distant planets, hero typography, and interface chrome while honoring `prefers-reduced-motion`.
- **Interactive 3D Showcases:** Dedicated lazy-loaded WebGL scenes for the rotating planetary project showcase (`ProjectScene`) and draggable Fibonacci-sphere skills constellation (`SkillsScene`), with static cosmic fallbacks when WebGL is unavailable.

---

## UI and Design

- **Styling Architecture:** Hand-authored CSS (`variables.css` and `global.css`) with zero external CSS frameworks, custom dark-space color tokens (`#04060c` base, `#f4f6fb` / `#9ca8bd` high-contrast typography), and `44×44px` minimum touch targets.
- **Typography:** Loaded from [Google Fonts](https://fonts.google.com/):
  - **Cormorant Garamond** — editorial display serif for hero and section headings
  - **Inter** — clean sans-serif for body copy and descriptions
  - **IBM Plex Mono** — technical metadata, coordinates, and navigation labels
- **Custom Target Cursor:** Delegated corner-snapping cursor (`TargetCursor`) adapted from [React Bits](https://reactbits.dev/animations/target-cursor) using GSAP `quickTo`, automatically disabled on coarse pointers and reduced-motion preferences.
- **Icons & Vector Graphics:** Inline `<svg>` vector icons for GitHub, LinkedIn, and email links, alongside custom SVG geometry for the portrait orbital arc and education constellation map.
- **Accessibility & Responsive Layout:** Skip-to-content link, `Escape`-dismissible mobile navigation drawer, keyboard-accessible project repository index, toggleable accessible skills list, and responsive breakpoints spanning `360px` to `1920px`.

---

## Assets and Resources

| Asset Type | Resource | Source / Attribution |
|---|---|---|
| **Earth Texture Maps** | `earth_atmos_2048.jpg`, `earth_normal_2048.jpg`, `earth_specular_2048.jpg`, `earth_clouds_1024.png` | Three.js / NASA public planetary texture maps |
| **Planetary Texture Maps** | `2k_mars.jpg`, `2k_neptune.jpg`, `2k_saturn.jpg`, `2k_saturn_ring_alpha.png` | [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0) |
| **Lunar Bump Map** | `moon_1024.jpg` | Three.js / NASA public planetary texture maps |
| **Procedural Shaders** | Starfield pinpoint, Milky Way FBM dust, photographic grain, and Fresnel atmosphere shaders | Custom GLSL shaders authored in-project |
| **Fonts** | Cormorant Garamond, Inter, IBM Plex Mono | [Google Fonts](https://fonts.google.com/) |
| **Images & Branding** | `profile.jpg` (About portrait) and `favicon.svg` | Personal portfolio assets |

---

## Project Features

- **Gradual Cosmic Reveal:** Staged emergence from darkness across the 3D starfield, Earth, distant planets, landing title, and navigation.
- **Interactive Astronomical Starfield:** Depth-layered pinpoint stars, faint Milky Way dust, and 4-direction pointer parallax that settles cleanly when idle.
- **Independent 3D Earth & Forward Journey:** Stationary foreground Earth composition with drag-to-spin interaction and a scroll-driven camera flyby into deep space.
- **Planetary Project Showcase:** Rotating 3D textured planets (`AirMesh`, `PixelShrink`, `NexSight`) with viewport-aware portal hover cards, direct GitHub links, and a touch-friendly mobile index.
- **Education Constellation:** Connected SVG node map and responsive mobile cards presenting verified academic milestones.
- **Interactive 3D Skills Sphere:** Draggable 3D typography constellation with category filtering (`ALL`, `AI / ML`, `FRONTEND`, `BACKEND`, `TOOLS`) and a toggleable accessible list view.
- **Minimal Contact Destination:** Transparent deep-space closing section with one-click email clipboard copy and verified external links.


## Cinematic Journey

The page uses one shared scroll progress value to drive the 3D environment from space into a prehistoric landscape. The camera, incoming asteroid, ground reveal, and original dinosaur character respond to the same scroll position, so scrolling upward reverses the sequence naturally.

The dinosaur is an original character assembled from Three.js geometry in `src/scenes/CinematicScene.jsx`. It is authored in code for this project; it is not an AI-generated image, downloaded model, or stock character. Existing Earth and planetary texture files remain part of the project.

### Motion and accessibility

- The story is driven by GSAP ScrollTrigger and the existing Lenis scroll integration.
- The 3D scene is a persistent background behind semantic HTML sections; project links, education details, skills, and contact information remain real selectable content.
- The existing navigation and skip link remain available.
- A CSS fallback is used when WebGL is unavailable, and reduced-motion preferences disable the animated canvas.
- Mobile uses a lower device-pixel ratio to reduce GPU load.

### Asset policy

No AI-generated visual assets are used. The new dinosaur and impact environment are authored from Three.js primitives in source. Existing planetary textures retain their original attributions and licences as recorded in `AGENTS.md`; do not redistribute or replace those files without preserving their source credits.

# Hazeem Shafi — Interactive 3D Portfolio

A compact third-person portfolio world built with React, Three.js and React Three Fiber. Explore a small island on foot, approach landmarks and open the portfolio information attached to each place.

[Live website](https://hazeemshafi.vercel.app/) · [GitHub profile](https://github.com/MHazeemShafi)

## Experience

The portfolio is designed as one small explorable environment rather than a conventional page with a 3D hero. Five locations contain the core information:

- **About** — profile and introduction
- **Education** — verified academic history
- **Workshop** — skills and tools
- **Projects** — AirMesh, PixelShrink and NexSight
- **Contact** — email, GitHub and LinkedIn

### Controls

| Input | Action |
|---|---|
| W / A / S / D | Move |
| Arrow keys | Move |
| E | Interact with the nearby landmark |
| Escape | Close an open panel |
| Touch directional pad | Move on mobile |
| On-screen interaction prompt | Open a nearby location |

The location rail also provides direct access to every section, so visitors are never forced to navigate the world to reach important information.

## Technology

- React 19 and Vite 8
- Three.js and React Three Fiber
- Drei for 3D-projected landmark labels
- Pure CSS for the interface and responsive controls
- Vercel deployment

## Accessibility and performance

- Keyboard movement and direct section navigation
- Touch controls for mobile devices
- Semantic content panels and a skip-to-content path
- Reduced visual motion where supported
- Adaptive device pixel ratio and a deliberately compact scene

## Assets and licensing

The current environment and player silhouette are built from Three.js geometry; no AI-generated images, models or textures are used. The player is a functional prototype, not the final character asset. The next asset pass will replace it with a human-created, appropriately licensed animated character and add a matching environment kit. Asset provenance and the exact licence will be recorded here before those files are shipped.

Existing texture assets in the repository are retained from the previous portfolio version:
- Planet textures: [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0).
- Earth and lunar textures: existing Three.js / NASA public planetary texture resources.

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run lint
npm test
```

## Project structure

```
src/
  App.jsx                  Portfolio UI, panels and input handling
  scenes/
    ExplorerWorld.jsx      Island, player movement, camera and landmarks
  data/
    projects.js            Verified project information
    education.js           Verified education history
    skills.js              Skills and tools
  styles/
    global.css             Responsive experience and panel styling
    variables.css          Shared design tokens
```

## Verified profile information

- Hazeem Shafi
- B.E. Computer Science & Engineering, P.A. College of Engineering (2025–2029)
- GHSS Paravanadukam (2024–2025)

## Licensing

No project-wide source licence is declared yet. Every external model, texture, font or sound added to the project will have its original creator and licence recorded here before release.

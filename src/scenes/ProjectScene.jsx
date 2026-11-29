import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import ProjectPlanet from "../components/3d/ProjectPlanet";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

export default function ProjectScene({ projects }) {
  const [webgl] = useState(() => isWebGLAvailable());
  const [reduced] = useState(() => prefersReducedMotion());
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!webgl) {
    return (
      <div className="planets-fallback" role="list" aria-label="Project planets">
        {projects.map((p) => (
          <a
            key={p.slug}
            href={p.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="planet-fallback-orb cursor-target"
            aria-label={`${p.name} — open GitHub repository`}
          >
            <span
              className="planet-fallback-sphere"
              style={{ "--orb-accent": p.planet.atmosphereColor }}
              aria-hidden="true"
            />
            <span className="planet-label-num">{p.number} · {p.category}</span>
            <span className="planet-label-name">{p.name}</span>
            <span className="planet-fallback-desc">{p.shortDesc}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="projects-canvas-wrap">
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.15, isMobile ? 11.4 : 8.5], fov: 44 }}
      >
        <ambientLight intensity={0.26} color="#9db8ff" />
        <directionalLight position={[6, 4, 5]} intensity={2.2} color="#fff6eb" />
        <directionalLight position={[-5, -3, -4]} intensity={0.35} color="#4d8dff" />

        <Suspense fallback={null}>
          {projects.map((project) => (
            <ProjectPlanet key={project.slug} project={project} reduced={reduced} />
          ))}
        </Suspense>
      </Canvas>
    </div>
  );
}

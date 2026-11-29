import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import ProjectPlanet from "../components/3d/ProjectPlanet";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

function CameraRig({ selectedProject, isMobile }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.2, 8.8));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    if (selectedProject) {
      const [px, py, pz] = selectedProject.planet.position;
      targetPos.current.set(px + (isMobile ? 0 : -1.1), py + 0.2, pz + (isMobile ? 4.4 : 4.2));
      targetLook.current.set(px, py, pz);
    } else {
      targetPos.current.set(0, 0.2, isMobile ? 11.2 : 8.6);
      targetLook.current.set(0, 0, 0);
    }

    camera.position.lerp(targetPos.current, 0.06);
    currentLook.current.lerp(targetLook.current, 0.06);
    camera.lookAt(currentLook.current);
  });

  return null;
}

export default function ProjectScene({ projects, selectedSlug, onSelect }) {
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

  const selectedProject = projects.find((p) => p.slug === selectedSlug) || null;

  if (!webgl) {
    return (
      <div className="planets-fallback" role="list" aria-label="Project planets">
        {projects.map((p) => (
          <button
            key={p.slug}
            type="button"
            className={`planet-fallback-orb${selectedSlug === p.slug ? " is-selected" : ""}`}
            style={{
              "--orb-primary": p.planet.primaryColor,
              "--orb-secondary": p.planet.secondaryColor,
            }}
            onClick={() => onSelect(p.slug)}
          >
            <span className="planet-fallback-sphere" aria-hidden="true" />
            <span className="planet-label-num">{p.number}</span>
            <span className="planet-label-name">{p.name}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="projects-canvas-wrap">
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.2, isMobile ? 11.2 : 8.6], fov: 44 }}
        onPointerMissed={() => {
          if (selectedSlug) onSelect(null);
        }}
      >
        <ambientLight intensity={0.28} color="#9db8ff" />
        <directionalLight position={[6, 4, 5]} intensity={2.2} color="#fff6eb" />
        <directionalLight position={[-5, -3, -4]} intensity={0.4} color="#4d8dff" />

        <CameraRig selectedProject={selectedProject} isMobile={isMobile} />

        <Suspense fallback={null}>
          {projects.map((project) => (
            <ProjectPlanet
              key={project.slug}
              project={project}
              isSelected={selectedSlug === project.slug}
              isDimmed={Boolean(selectedSlug && selectedSlug !== project.slug)}
              onSelect={onSelect}
              reduced={reduced}
            />
          ))}
        </Suspense>
      </Canvas>
    </div>
  );
}

import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import ProjectPlanet from "../components/3d/ProjectPlanet";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

const TAN_HALF_FOV = Math.tan(THREE.MathUtils.degToRad(22)); // fov = 44 -> half = 22 deg

function ResponsiveProjectCamera() {
  useFrame((state) => {
    const cam = state.camera;
    const aspect = state.size.width / Math.max(1, state.size.height);
    // Span covers AirMesh (-4.56) to NexSight ring (+5.81) with breathing room
    const requiredZ = Math.max(8.5, 6.2 / (aspect * TAN_HALF_FOV));
    if (Math.abs(cam.position.z - requiredZ) > 0.01) {
      cam.position.z += (requiredZ - cam.position.z) * 0.25;
      cam.updateProjectionMatrix();
    }
  });

  return null;
}

// Portal card — rendered in react-dom (outside R3F Canvas) directly into document.body
function PlanetCard({
  project,
  visible,
  screenX,
  screenY,
  pillHeight,
  onEnter,
  onLeave,
  onDismiss,
}) {
  const cardRef = useRef(null);
  const [viewportTick, setViewportTick] = useState(0);
  const [style, setStyle] = useState({
    position: "fixed",
    top: "-9999px",
    left: "-9999px",
    opacity: 0,
    pointerEvents: "none",
  });

  useEffect(() => {
    const bump = () => setViewportTick((t) => t + 1);
    window.addEventListener("resize", bump, { passive: true });
    return () => window.removeEventListener("resize", bump);
  }, []);

  // Dismiss on outside tap/click when open (touchscreens)
  useEffect(() => {
    if (!visible || !project) return;
    const handlePointerDown = (e) => {
      if (cardRef.current && cardRef.current.contains(e.target)) return;
      if (e.target.closest?.(`[data-planet-slug="${project.slug}"]`)) return;
      onDismiss();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [visible, onDismiss, project]);

  useLayoutEffect(() => {
    if (!cardRef.current || !project) return;

    const card = cardRef.current;
    const MARGIN = 12;
    const GAP = 10;

    const rect = card.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const pillBottom = screenY + pillHeight / 2;
    const pillTop = screenY - pillHeight / 2;

    const spaceBelow = vh - (pillBottom + GAP + MARGIN);
    const spaceAbove = pillTop - GAP - MARGIN;

    let top = pillBottom + GAP;
    let placeAbove = false;

    if (rect.height > spaceBelow && (spaceAbove >= rect.height || spaceAbove > spaceBelow)) {
      top = pillTop - GAP - rect.height;
      placeAbove = true;
    }

    // Clamp vertically inside viewport
    top = Math.max(MARGIN, Math.min(top, vh - rect.height - MARGIN));

    // Center horizontally on planet pill, then clamp inside viewport
    let left = screenX - rect.width / 2;
    left = Math.max(MARGIN, Math.min(left, vw - rect.width - MARGIN));

    setStyle({
      position: "fixed",
      top: `${Math.round(top)}px`,
      left: `${Math.round(left)}px`,
      opacity: visible ? 1 : 0,
      pointerEvents: visible ? "auto" : "none",
      "--card-above": placeAbove ? "1" : "0",
    });
  }, [visible, project, screenX, screenY, pillHeight, viewportTick]);

  if (!project) return null;

  return createPortal(
    <a
      ref={cardRef}
      href={project.repository}
      target="_blank"
      rel="noopener noreferrer"
      className={`planet-hover-card planet-hover-card--portal cursor-target${visible ? " is-visible" : ""}`}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      style={style}
      onMouseEnter={() => onEnter(project.slug)}
      onMouseLeave={onLeave}
    >
      <span className="planet-hover-cat">
        {project.number} · {project.category}
      </span>
      <strong className="planet-hover-title">{project.name}</strong>
      <p className="planet-hover-desc">{project.shortDesc}</p>
      {project.event ? (
        <span className="planet-hover-meta">
          {project.event} · {project.role}
        </span>
      ) : (
        <span className="planet-hover-meta">{project.metaLine}</span>
      )}
    </a>,
    document.body
  );
}

export default function ProjectScene({ projects }) {
  const [webgl] = useState(() => isWebGLAvailable());
  const [reduced] = useState(() => prefersReducedMotion());
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [activeSlug, setActiveSlug] = useState(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, h: 28 });
  const leaveTimerRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const cancelLeave = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const handleEnter = useCallback(
    (slug) => {
      cancelLeave();
      setActiveSlug(slug);
    },
    [cancelLeave]
  );

  const handleLeave = useCallback(() => {
    cancelLeave();
    leaveTimerRef.current = setTimeout(() => setActiveSlug(null), 160);
  }, [cancelLeave]);

  const handleDismiss = useCallback(() => {
    cancelLeave();
    setActiveSlug(null);
  }, [cancelLeave]);

  const handleCoords = useCallback((nextCoords) => {
    setCoords((prev) => {
      if (
        Math.abs(prev.x - nextCoords.x) < 0.5 &&
        Math.abs(prev.y - nextCoords.y) < 0.5 &&
        Math.abs(prev.h - nextCoords.h) < 0.5
      ) {
        return prev;
      }
      return nextCoords;
    });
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

  const activeProject = projects.find((p) => p.slug === activeSlug) || null;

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
        <ResponsiveProjectCamera />

        <Suspense fallback={null}>
          {projects.map((project) => (
            <ProjectPlanet
              key={project.slug}
              project={project}
              reduced={reduced}
              hovered={activeSlug === project.slug}
              onEnter={handleEnter}
              onLeave={handleLeave}
              onCoords={handleCoords}
            />
          ))}
        </Suspense>
      </Canvas>

      <PlanetCard
        project={activeProject}
        visible={Boolean(activeProject)}
        screenX={coords.x}
        screenY={coords.y}
        pillHeight={coords.h}
        onEnter={handleEnter}
        onLeave={handleLeave}
        onDismiss={handleDismiss}
      />
    </div>
  );
}

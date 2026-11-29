import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import MilkyWayDust from "../components/3d/MilkyWayDust";
import Starfield from "../components/3d/Starfield";
import EarthGlobe from "../components/3d/EarthGlobe";
import AmbientSpaceEvents from "../components/3d/AmbientSpaceEvents";
import DistantPlanets from "../components/3d/DistantPlanets";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

function easeOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function ForwardCameraRig({ journeyRef }) {
  const lookVec = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    const cam = state.camera;
    const p = journeyRef?.current?.progress ?? 0;

    // Camera travels forward along -Z (scroll-only). Earth is at world [0,-2.95,0] and must
    // remain unaffected by pointer movement. Only scroll drives camera Z and the flyby Y-lift.
    const targetZ = THREE.MathUtils.lerp(5.2, -44.0, p);
    const flybyLift = Math.min(1, p * 4.5) * 0.28;

    cam.position.x += (0 - cam.position.x) * 0.08;
    cam.position.y += (0.2 + flybyLift - cam.position.y) * 0.06;
    cam.position.z += (targetZ - cam.position.z) * 0.12;

    lookVec.current.set(0, flybyLift * 0.6, cam.position.z - 5.2);
    cam.lookAt(lookVec.current);
  });

  return null;
}

function RevealController({ active, reduced, revealRef, onReady }) {
  const elapsedRef = useRef(0);
  const notifiedRef = useRef(false);

  useEffect(() => {
    if (!notifiedRef.current) {
      notifiedRef.current = true;
      onReady?.();
    }
  }, [onReady]);

  useFrame((_, delta) => {
    if (reduced) {
      revealRef.current.dust = 1;
      revealRef.current.stars = 1;
      revealRef.current.earth = 1;
      return;
    }
    if (!active) return;

    elapsedRef.current = Math.min(2.0, elapsedRef.current + Math.min(delta, 0.05));
    const t = elapsedRef.current;

    // Stage 2: Starfield & Milky Way dust emerge (0.04s -> 0.92s)
    revealRef.current.dust = easeOutCubic((t - 0.04) / 0.88);
    revealRef.current.stars = easeOutCubic((t - 0.04) / 0.92);
    // Stage 3: Earth & distant planets emerge smoothly (0.28s -> 1.15s)
    revealRef.current.earth = easeOutCubic((t - 0.28) / 0.87);
  });

  return null;
}

export default function SpaceScene({ journeyRef, dragRef, starActivityRef, onSceneReady }) {
  const [webgl, setWebgl] = useState(() => isWebGLAvailable());
  const [reduced] = useState(() => prefersReducedMotion());
  const [sceneReady, setSceneReady] = useState(false);
  const [viewport, setViewport] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1440
  );

  const revealRef = useRef({
    dust: reduced ? 1 : 0,
    stars: reduced ? 1 : 0,
    earth: reduced ? 1 : 0,
  });

  const pointerStateRef = useRef({ x: 0, y: 0, activity: 0 });

  useEffect(() => {
    const onResize = () => setViewport(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!webgl) {
      onSceneReady?.();
    }
  }, [webgl, onSceneReady]);

  // Mirror starfield activity to Hero without React state updates
  useEffect(() => {
    if (!starActivityRef) return undefined;
    let rafId;
    const sync = () => {
      starActivityRef.current.activity = pointerStateRef.current.activity;
      rafId = requestAnimationFrame(sync);
    };
    rafId = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(rafId);
  }, [starActivityRef]);

  if (!webgl) {
    return (
      <div className="space-bg space-bg--fallback" aria-hidden="true">
        <div className="hero-earth-fallback-orb" />
      </div>
    );
  }

  const isMobile = viewport < 768;
  const isTablet = viewport >= 768 && viewport < 1024;

  // Exact original Earth scale and bottom-centered position
  const earthScale = isMobile ? 2.0 : isTablet ? 2.35 : 2.75;
  const earthPos = isMobile ? [0, -2.55, 0] : isTablet ? [0, -2.7, 0] : [0, -2.95, 0];

  const handleReady = () => {
    setSceneReady(true);
    onSceneReady?.();
  };

  return (
    <div className="space-bg" aria-hidden="true">
      <Canvas
        dpr={[1, 1.65]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.2, 5.2], fov: 42, near: 0.1, far: 220 }}
        frameloop={reduced ? "demand" : "always"}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setWebgl(false);
          });
        }}
      >
        <ambientLight intensity={0.22} color="#9bb8ff" />
        <directionalLight position={[5.5, 3.2, 4.0]} intensity={2.6} color="#fff7eb" />
        <directionalLight position={[-4.5, -1.5, -3.5]} intensity={0.35} color="#3b82f6" />

        <ForwardCameraRig journeyRef={journeyRef} />

        <Suspense fallback={null}>
          <RevealController
            active={sceneReady}
            reduced={reduced}
            revealRef={revealRef}
            onReady={handleReady}
          />
          <MilkyWayDust pointerStateRef={pointerStateRef} revealRef={revealRef} />
          <Starfield
            count={isMobile ? 2200 : 5800}
            reduced={reduced}
            revealRef={revealRef}
            pointerStateRef={pointerStateRef}
          />
          <AmbientSpaceEvents reduced={reduced} />
          <DistantPlanets reduced={reduced} revealRef={revealRef} />
          <EarthGlobe
            position={earthPos}
            scale={earthScale}
            reduced={reduced}
            dragRef={dragRef}
            revealRef={revealRef}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

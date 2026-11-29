import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Starfield from "../components/3d/Starfield";
import EarthGlobe from "../components/3d/EarthGlobe";
import AmbientSpaceEvents from "../components/3d/AmbientSpaceEvents";
import DistantPlanets from "../components/3d/DistantPlanets";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

function ForwardCameraRig({ journeyRef }) {
  const lookVec = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    const cam = state.camera;
    const p = journeyRef?.current?.progress ?? 0;

    // Camera travels forward along -Z (scroll-only). Earth is at world [0,-2.95,0] and must
    // remain unaffected by pointer movement. Only scroll drives camera Z and the flyby Y-lift.
    const targetZ = THREE.MathUtils.lerp(5.2, -44.0, p);
    const flybyLift = Math.min(1, p * 4.5) * 0.28;

    // X is locked at 0 — no pointer-based horizontal drift so Earth stays centered.
    cam.position.x += (0 - cam.position.x) * 0.08;
    cam.position.y += (0.2 + flybyLift - cam.position.y) * 0.06;
    cam.position.z += (targetZ - cam.position.z) * 0.12;

    // Look straight ahead (+flybyLift on Y so camera clears Earth's northern cap)
    lookVec.current.set(0, flybyLift * 0.6, cam.position.z - 5.2);
    cam.lookAt(lookVec.current);
  });

  return null;
}

export default function SpaceScene({ journeyRef, dragRef }) {
  const [webgl, setWebgl] = useState(() => isWebGLAvailable());
  const [reduced] = useState(() => prefersReducedMotion());
  const [viewport, setViewport] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1440
  );

  useEffect(() => {
    const onResize = () => setViewport(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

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
          <Starfield count={isMobile ? 1550 : 4000} reduced={reduced} />
          <AmbientSpaceEvents reduced={reduced} />
          <DistantPlanets reduced={reduced} />
          <EarthGlobe
            position={earthPos}
            scale={earthScale}
            reduced={reduced}
            dragRef={dragRef}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

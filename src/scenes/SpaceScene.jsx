import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Starfield from "../components/3d/Starfield";
import EarthGlobe from "../components/3d/EarthGlobe";
import Satellite from "../components/3d/Satellite";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

function SharedCameraRig({ transitionRef, isMobile }) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const lookVec = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    const onPointer = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.25;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 0.16;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => window.removeEventListener("pointermove", onPointer);
  }, []);

  useFrame((state) => {
    const cam = state.camera;
    const p = transitionRef?.current?.progress ?? 0;

    // Seamless scroll-driven camera travel:
    // p = 0    -> Hero framing (z = 5.2, y = 0.25)
    // p = 0.55 -> Approaching Earth surface (z = 2.0, y = -0.35)
    // p = 1.0  -> Past Earth into open deep space for About & below (z = -1.5, y = 0)
    const startZ = isMobile ? 5.6 : 5.2;
    const midZ = 2.0;
    const endZ = -1.6;

    let targetZ;
    let targetY;
    if (p <= 0.55) {
      const t = p / 0.55;
      targetZ = THREE.MathUtils.lerp(startZ, midZ, t);
      targetY = THREE.MathUtils.lerp(0.25, -0.35, t);
    } else {
      const t = (p - 0.55) / 0.45;
      targetZ = THREE.MathUtils.lerp(midZ, endZ, t);
      targetY = THREE.MathUtils.lerp(-0.35, 0.0, t);
    }

    cam.position.x += (pointerRef.current.x - cam.position.x) * 0.04;
    cam.position.y += (targetY - pointerRef.current.y - cam.position.y) * 0.06;
    cam.position.z += (targetZ - cam.position.z) * 0.08;

    lookVec.current.set(0, targetY * 0.4, cam.position.z - 6);
    cam.lookAt(lookVec.current);
  });

  return null;
}

export default function SpaceScene({ transitionRef }) {
  const [webgl] = useState(() => isWebGLAvailable());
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
  const earthScale = isMobile ? 1.95 : isTablet ? 2.3 : 2.65;
  const earthPos = isMobile ? [0, -2.35, 0] : isTablet ? [0, -2.55, 0] : [0, -2.7, 0];

  return (
    <div className="space-bg" aria-hidden="true">
      <Canvas
        dpr={[1, 1.65]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.25, isMobile ? 5.6 : 5.2], fov: 44, near: 0.1, far: 220 }}
        frameloop={reduced ? "demand" : "always"}
      >
        <ambientLight intensity={0.22} color="#9bb8ff" />
        <directionalLight position={[5.5, 3.2, 4.0]} intensity={2.5} color="#fff7eb" />
        <directionalLight position={[-4.5, -1.5, -3.5]} intensity={0.35} color="#3b82f6" />

        <SharedCameraRig transitionRef={transitionRef} isMobile={isMobile} />

        <Suspense fallback={null}>
          <Starfield count={isMobile ? 1100 : 3200} reduced={reduced} />
          <EarthGlobe
            basePosition={earthPos}
            baseScale={earthScale}
            reduced={reduced}
            transitionRef={transitionRef}
          />
          <Satellite
            reduced={reduced}
            center={earthPos}
            orbitRadius={earthScale * 1.18}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import EarthGlobe from "../components/3d/EarthGlobe";
import Satellite from "../components/3d/Satellite";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

export default function EarthScene({ scrollProgressRef }) {
  const [webgl] = useState(() => isWebGLAvailable());
  const [reduced] = useState(() => prefersReducedMotion());
  const [viewport, setViewport] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1440
  );
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    const onResize = () => {
      if (mountedRef.current) setViewport(window.innerWidth);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      mountedRef.current = false;
      window.removeEventListener("resize", onResize);
    };
  }, []);

  if (!webgl) {
    return (
      <div className="hero-earth-fallback" aria-hidden="true">
        <div className="hero-earth-fallback-orb" />
      </div>
    );
  }

  const isMobile = viewport < 768;
  const isTablet = viewport >= 768 && viewport < 1024;
  const earthScale = isMobile ? 2.0 : isTablet ? 2.35 : 2.75;
  const earthPos = isMobile ? [0, -2.55, 0] : isTablet ? [0, -2.7, 0] : [0, -2.95, 0];

  return (
    <div className="hero-earth-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.2, 5.2], fov: 42 }}
        frameloop={reduced ? "demand" : "always"}
      >
        <ambientLight intensity={0.22} color="#9bb8ff" />
        <directionalLight position={[5.5, 3.2, 4.0]} intensity={2.6} color="#fff7eb" />
        <directionalLight position={[-4.5, -1.5, -3.5]} intensity={0.35} color="#3b82f6" />

        <Suspense fallback={null}>
          <EarthGlobe
            position={earthPos}
            scale={earthScale}
            reduced={reduced}
            scrollProgressRef={scrollProgressRef}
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

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Starfield from "../components/3d/Starfield";
import EarthGlobe from "../components/3d/EarthGlobe";
import AmbientSpaceEvents from "../components/3d/AmbientSpaceEvents";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

function ParallaxCameraRig({ isMobile }) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const lookVec = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    const onPointer = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.28;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 0.18;
    };
    const onTouch = (e) => {
      if (e.touches?.[0]) {
        pointerRef.current.x = (e.touches[0].clientX / window.innerWidth - 0.5) * 0.22;
        pointerRef.current.y = (e.touches[0].clientY / window.innerHeight - 0.5) * 0.14;
      }
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  useFrame((state) => {
    const cam = state.camera;
    const baseZ = isMobile ? 6.0 : 5.4;
    // Camera stays safely outside all planetary geometry at fixed Z, subtle parallax only
    cam.position.x += (pointerRef.current.x - cam.position.x) * 0.04;
    cam.position.y += (0.2 - pointerRef.current.y - cam.position.y) * 0.04;
    cam.position.z = baseZ;
    lookVec.current.set(0, 0, 0);
    cam.lookAt(lookVec.current);
  });

  return null;
}

export default function SpaceScene({ transitionRef, dragRef }) {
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
  const earthScale = isMobile ? 1.85 : isTablet ? 2.15 : 2.45;
  const earthPos = isMobile ? [0, -2.15, 0] : isTablet ? [0, -2.25, 0] : [0, -2.35, 0];

  return (
    <div className="space-bg" aria-hidden="true">
      <Canvas
        dpr={[1, 1.65]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.2, isMobile ? 6.0 : 5.4], fov: 44, near: 0.1, far: 220 }}
        frameloop={reduced ? "demand" : "always"}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setWebgl(false);
          });
        }}
      >
        <ambientLight intensity={0.22} color="#9bb8ff" />
        <directionalLight position={[5.5, 3.2, 4.0]} intensity={2.5} color="#fff7eb" />
        <directionalLight position={[-4.5, -1.5, -3.5]} intensity={0.35} color="#3b82f6" />

        <ParallaxCameraRig isMobile={isMobile} />

        <Suspense fallback={null}>
          <Starfield count={isMobile ? 1100 : 3200} reduced={reduced} />
          <AmbientSpaceEvents reduced={reduced} />
          <EarthGlobe
            basePosition={earthPos}
            baseScale={earthScale}
            reduced={reduced}
            transitionRef={transitionRef}
            dragRef={dragRef}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

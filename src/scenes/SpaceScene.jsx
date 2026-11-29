import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Starfield from "../components/3d/Starfield";
import EarthGlobe from "../components/3d/EarthGlobe";
import AmbientSpaceEvents from "../components/3d/AmbientSpaceEvents";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

function ForwardCameraRig({ journeyRef }) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const lookVec = useRef(new THREE.Vector3(0, 0, -20));

  useEffect(() => {
    const onPointer = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.35;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 0.22;
    };
    const onTouch = (e) => {
      if (e.touches?.[0]) {
        pointerRef.current.x = (e.touches[0].clientX / window.innerWidth - 0.5) * 0.25;
        pointerRef.current.y = (e.touches[0].clientY / window.innerHeight - 0.5) * 0.16;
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
    const p = journeyRef?.current?.progress ?? 0;

    // Genuine forward travel along -Z axis:
    // Start: z = +6.5 (Earth at z = -3.5, offset [3.6, -1.35] ahead & to the side)
    // Pass Earth around p ≈ 0.20 (cam.z = -3.5, safely 3.84 units away from Earth center)
    // Earth passes behind camera (cam.z < -6.1) and disappears completely
    // Continue forward into deep space through z = -42.0
    const targetZ = THREE.MathUtils.lerp(6.5, -42.0, p);

    cam.position.x += (pointerRef.current.x - cam.position.x) * 0.045;
    cam.position.y += (-pointerRef.current.y - cam.position.y) * 0.045;
    cam.position.z += (targetZ - cam.position.z) * 0.12;

    // Maintain consistent forward viewing direction along -Z
    lookVec.current.set(cam.position.x * 0.3, cam.position.y * 0.3, cam.position.z - 20);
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

  // Earth positioned ahead and to the side of the camera's forward trajectory (x=0, y=0)
  // Guaranteed safe clearance (> 1.1 units outside outer atmosphere at closest approach)
  const earthScale = isMobile ? 1.65 : isTablet ? 1.9 : 2.15;
  const earthPos = isMobile ? [2.45, -1.55, -3.5] : isTablet ? [3.1, -1.45, -3.5] : [3.6, -1.35, -3.5];

  return (
    <div className="space-bg" aria-hidden="true">
      <Canvas
        dpr={[1, 1.65]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 6.5], fov: 46, near: 0.1, far: 220 }}
        frameloop={reduced ? "demand" : "always"}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setWebgl(false);
          });
        }}
      >
        <ambientLight intensity={0.22} color="#9bb8ff" />
        <directionalLight position={[6, 4, 5]} intensity={2.5} color="#fff7eb" />
        <directionalLight position={[-5, -2, -2]} intensity={0.35} color="#3b82f6" />

        <ForwardCameraRig journeyRef={journeyRef} />

        <Suspense fallback={null}>
          <Starfield count={isMobile ? 1100 : 3200} reduced={reduced} />
          <AmbientSpaceEvents reduced={reduced} />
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

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Starfield from "../components/3d/Starfield";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

export default function SpaceScene() {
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
    return <div className="space-bg space-bg--fallback" aria-hidden="true" />;
  }

  return (
    <div className="space-bg" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 12], fov: 60, near: 0.1, far: 200 }}
        frameloop={reduced ? "demand" : "always"}
      >
        <Suspense fallback={null}>
          <Starfield count={isMobile ? 1100 : 3200} reduced={reduced} />
        </Suspense>
      </Canvas>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import EarthGlobe from "../components/3d/EarthGlobe";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

function Dinosaur({ journeyRef }) {
  const root = useRef(null);
  const leftLeg = useRef(null);
  const rightLeg = useRef(null);
  const leftArm = useRef(null);
  const rightArm = useRef(null);
  const tail = useRef(null);
  const elapsed = useRef(0);

  const skin = useMemo(() => new THREE.MeshStandardMaterial({ color: "#789b72", roughness: 0.82 }), []);
  const belly = useMemo(() => new THREE.MeshStandardMaterial({ color: "#c8b88a", roughness: 0.9 }), []);
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#263b32", roughness: 0.8 }), []);
  const eye = useMemo(() => new THREE.MeshStandardMaterial({ color: "#fff3d8", roughness: 0.3 }), []);
  const pupil = useMemo(() => new THREE.MeshStandardMaterial({ color: "#17221d", roughness: 0.25 }), []);

  useEffect(() => () => {
    [skin, belly, dark, eye, pupil].forEach((material) => material.dispose());
  }, [skin, belly, dark, eye, pupil]);

  useFrame((_, delta) => {
    elapsed.current += Math.min(delta, 0.04);
    const p = journeyRef.current.progress;
    if (!root.current) return;
    const appear = THREE.MathUtils.smoothstep(p, 0.2, 0.34);
    const leave = 1 - THREE.MathUtils.smoothstep(p, 0.82, 0.94);
    root.current.visible = appear * leave > 0.015;
    root.current.position.x = THREE.MathUtils.lerp(3.4, -2.8, THREE.MathUtils.clamp((p - 0.28) / 0.64, 0, 1));
    root.current.position.y = -2.15 + Math.sin(elapsed.current * 8) * 0.055 * (p > 0.28 ? 1 : 0);
    root.current.rotation.z = Math.sin(elapsed.current * 8) * 0.025;
    const run = p > 0.27 && p < 0.91 ? 1 : 0;
    const stride = Math.sin(elapsed.current * 10) * run;
    if (leftLeg.current) leftLeg.current.rotation.x = stride * 0.75;
    if (rightLeg.current) rightLeg.current.rotation.x = -stride * 0.75;
    if (leftArm.current) leftArm.current.rotation.x = -stride * 0.35 - 0.25;
    if (rightArm.current) rightArm.current.rotation.x = stride * 0.35 - 0.25;
    if (tail.current) tail.current.rotation.y = Math.sin(elapsed.current * 5) * 0.18;
    root.current.scale.setScalar(0.88 + appear * 0.12);
  });

  return (
    <group ref={root} position={[3.4, -2.15, 0.5]} scale={0.9}>
      {/* An original, code-authored low-poly character. No downloaded or generated model. */}
      <mesh position={[0, 0.35, 0]} scale={[0.78, 0.48, 0.38]} material={skin}>
        <sphereGeometry args={[1, 18, 14]} />
      </mesh>
      <mesh position={[-0.05, 0.16, 0.385]} scale={[0.5, 0.25, 0.08]} material={belly}>
        <sphereGeometry args={[1, 16, 12]} />
      </mesh>
      <mesh position={[0.52, 0.83, 0]} scale={[0.42, 0.4, 0.34]} material={skin}>
        <sphereGeometry args={[1, 18, 14]} />
      </mesh>
      <mesh position={[0.79, 0.64, 0.03]} scale={[0.35, 0.19, 0.29]} material={skin}>
        <sphereGeometry args={[1, 16, 12]} />
      </mesh>
      <mesh position={[0.82, 0.51, 0.05]} scale={[0.29, 0.09, 0.25]} material={belly}>
        <sphereGeometry args={[1, 14, 10]} />
      </mesh>
      <mesh position={[0.39, 1.08, 0.285]} scale={[0.115, 0.14, 0.07]} material={eye}>
        <sphereGeometry args={[1, 12, 10]} />
      </mesh>
      <mesh position={[0.43, 1.08, 0.348]} scale={[0.052, 0.075, 0.035]} material={pupil}>
        <sphereGeometry args={[1, 10, 8]} />
      </mesh>
      <mesh position={[0.96, 0.72, 0.22]} scale={[0.035, 0.035, 0.025]} material={dark}>
        <sphereGeometry args={[1, 8, 6]} />
      </mesh>
      <mesh position={[0.96, 0.72, -0.22]} scale={[0.035, 0.035, 0.025]} material={dark}>
        <sphereGeometry args={[1, 8, 6]} />
      </mesh>
      <group ref={tail} position={[-0.62, 0.42, 0]}>
        <mesh position={[-0.42, -0.05, 0]} rotation={[0, 0, -0.2]} scale={[0.58, 0.16, 0.19]} material={skin}>
          <coneGeometry args={[0.55, 1, 12]} />
        </mesh>
      </group>
      <group ref={leftArm} position={[0.34, 0.42, 0.32]}>
        <mesh rotation={[0.3, 0, -0.5]} scale={[0.12, 0.27, 0.12]} material={skin}>
          <capsuleGeometry args={[0.5, 0.5, 5, 8]} />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.34, 0.42, -0.32]}>
        <mesh rotation={[-0.3, 0, -0.5]} scale={[0.12, 0.27, 0.12]} material={skin}>
          <capsuleGeometry args={[0.5, 0.5, 5, 8]} />
        </mesh>
      </group>
      <group ref={leftLeg} position={[-0.24, -0.05, 0.22]}>
        <mesh position={[0, -0.28, 0]} scale={[0.16, 0.34, 0.16]} material={skin}>
          <capsuleGeometry args={[0.5, 0.6, 5, 8]} />
        </mesh>
        <mesh position={[0.12, -0.53, 0.04]} scale={[0.24, 0.1, 0.18]} material={skin}>
          <sphereGeometry args={[1, 10, 8]} />
        </mesh>
      </group>
      <group ref={rightLeg} position={[-0.24, -0.05, -0.22]}>
        <mesh position={[0, -0.28, 0]} scale={[0.16, 0.34, 0.16]} material={skin}>
          <capsuleGeometry args={[0.5, 0.6, 5, 8]} />
        </mesh>
        <mesh position={[0.12, -0.53, -0.04]} scale={[0.24, 0.1, 0.18]} material={skin}>
          <sphereGeometry args={[1, 10, 8]} />
        </mesh>
      </group>
    </group>
  );
}

function JourneyWorld({ journeyRef, reduced }) {
  const asteroid = useRef(null);
  const ground = useRef(null);
  const atmosphere = useRef(null);
  const cameraTarget = useRef(new THREE.Vector3(0, -0.35, 0));
  const rockMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#786c61", roughness: 1 }), []);
  const groundMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4c5947", roughness: 1, transparent: true, opacity: 0 }), []);
  const craterMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#242b2b", roughness: 1, transparent: true, opacity: 0 }), []);

  useEffect(() => () => {
    rockMaterial.dispose();
    groundMaterial.dispose();
    craterMaterial.dispose();
  }, [rockMaterial, groundMaterial, craterMaterial]);

  useFrame((state, delta) => {
    const p = journeyRef.current.progress;
    const t = state.clock.elapsedTime;
    const impact = THREE.MathUtils.smoothstep(p, 0.06, 0.23);
    if (asteroid.current) {
      const flight = THREE.MathUtils.clamp(p / 0.24, 0, 1);
      asteroid.current.visible = p < 0.3;
      asteroid.current.position.set(
        THREE.MathUtils.lerp(4.8, -0.5, flight),
        THREE.MathUtils.lerp(4.1, -2.25, flight),
        THREE.MathUtils.lerp(-1.8, 0.4, flight)
      );
      asteroid.current.rotation.x += delta * 1.7;
      asteroid.current.rotation.y += delta * 1.2;
      asteroid.current.scale.setScalar(0.68 + Math.sin(t * 12) * 0.025);
    }
    const land = THREE.MathUtils.smoothstep(p, 0.22, 0.38);
    if (ground.current) {
      ground.current.visible = land > 0.01;
      groundMaterial.opacity = land;
      craterMaterial.opacity = land * 0.8;
    }
    if (atmosphere.current) {
      atmosphere.current.material.opacity = impact * 0.2;
    }
    const cameraZ = THREE.MathUtils.lerp(8.2, 6.2, THREE.MathUtils.smoothstep(p, 0.24, 0.52));
    const cameraY = THREE.MathUtils.lerp(0.25, 0.05, THREE.MathUtils.smoothstep(p, 0.3, 0.6));
    state.camera.position.x += (0 - state.camera.position.x) * 0.035;
    state.camera.position.y += (cameraY - state.camera.position.y) * 0.035;
    state.camera.position.z += (cameraZ - state.camera.position.z) * 0.035;
    cameraTarget.current.set(0, -0.45, 0);
    state.camera.lookAt(cameraTarget.current);
    if (!reduced && p > 0.25) {
      state.camera.position.x += Math.sin(t * 0.2) * 0.0007;
    }
  });

  return (
    <>
      <color attach="background" args={["#050914"]} />
      <fog attach="fog" args={["#101a20", 9, 24]} />
      <ambientLight intensity={0.62} color="#a8b8c7" />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#f5d6ad" />
      <directionalLight position={[-5, 1, -3]} intensity={0.7} color="#7b9db8" />
      <EarthGlobe position={[0, -2.65, -3.4]} scale={2.55} reduced={reduced} revealRef={{ current: { earth: 1 } }} />
      <group ref={asteroid} position={[4.8, 4.1, -1.8]}>
        <mesh material={rockMaterial}>
          <dodecahedronGeometry args={[0.62, 1]} />
        </mesh>
        <mesh position={[-0.52, 0.05, -0.12]} rotation={[0, 0, -0.5]}>
          <coneGeometry args={[0.17, 1.35, 8]} />
          <meshBasicMaterial color="#e48a52" transparent opacity={0.62} />
        </mesh>
        <pointLight color="#e98a55" intensity={3.2} distance={4} />
      </group>
      <mesh ref={atmosphere} position={[0, -1.2, 0]}>
        <sphereGeometry args={[1.4, 24, 18]} />
        <meshBasicMaterial color="#e98b57" transparent opacity={0} side={THREE.BackSide} />
      </mesh>
      <group ref={ground} visible={false}>
        <mesh position={[0, -3.3, -1]} rotation={[-Math.PI / 2, 0, 0]} material={groundMaterial}>
          <planeGeometry args={[80, 80, 1, 1]} />
        </mesh>
        <mesh position={[-3.2, -3.1, -4]} scale={[2.8, 1.25, 1]} material={groundMaterial}>
          <sphereGeometry args={[1, 16, 10]} />
        </mesh>
        <mesh position={[3.6, -3.0, -5]} scale={[3.1, 1.5, 1]} material={groundMaterial}>
          <sphereGeometry args={[1, 16, 10]} />
        </mesh>
        <mesh position={[0, -3.27, 0.05]} scale={[1.7, 0.08, 0.8]} material={craterMaterial}>
          <sphereGeometry args={[1, 24, 12]} />
        </mesh>
        {[-5, -2.2, 2.4, 5.3].map((x, i) => (
          <mesh key={x} position={[x, -2.85 + (i % 2) * 0.15, -2.6]} scale={[0.28, 0.65 + (i % 2) * 0.2, 0.28]} material={groundMaterial}>
            <coneGeometry args={[1, 1.7, 7]} />
          </mesh>
        ))}
      </group>
      <Dinosaur journeyRef={journeyRef} />
    </>
  );
}

export default function CinematicScene({ journeyRef, onSceneReady }) {
  const [webgl, setWebgl] = useState(() => isWebGLAvailable());
  const [reduced] = useState(() => prefersReducedMotion());

  useEffect(() => {
    onSceneReady?.();
    const handleContextLost = (event) => {
      event.preventDefault();
      setWebgl(false);
    };
    return () => {};
  }, [onSceneReady]);

  if (!webgl) {
    return (
      <div className="space-bg space-bg--fallback cinematic-fallback" aria-hidden="true">
        <div className="hero-earth-fallback-orb" />
        <div className="cinematic-fallback-horizon" />
      </div>
    );
  }

  return (
    <div className="space-bg cinematic-scene" aria-hidden="true">
      <Canvas
        dpr={[1, 1.35]}
        gl={{ antialias: true, alpha: false, powerPreference: "default" }}
        camera={{ position: [0, 0.25, 8.2], fov: 42, near: 0.1, far: 100 }}
        frameloop={reduced ? "demand" : "always"}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (event) => {
            event.preventDefault();
            setWebgl(false);
          });
        }}
      >
        <JourneyWorld journeyRef={journeyRef} reduced={reduced} />
      </Canvas>
      <div className="cinematic-grade" />
    </div>
  );
}

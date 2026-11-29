/**
 * DistantPlanets — small, genuinely distant background planets scattered
 * in world space. Earth remains the dominant foreground object.
 *
 * Planets are placed at large 3D coordinates so they appear naturally
 * small and dim without any artificial scaling tricks. They exist in the
 * shared R3F scene and naturally approach/recede as the camera travels.
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// Z is negative = ahead of the starting camera; large negative = very far.
// Positions avoid Earth's horizon, the name region, and each other.
const PLANET_DEFS = [
  // Far right mid-distance — Mars-toned warm world
  { x:  14.5, y:  2.1, z: -18.0, r: 0.36, tex: "/textures/planets/2k_mars.jpg",    rot: 0.09, tx: 0.08, tz: 0.05 },
  // Upper-left deep space — Neptune-blue cold giant (visible on mobile & desktop, clear of name)
  { x: -4.2,  y:  4.6, z: -26.0, r: 0.32, tex: "/textures/planets/2k_neptune.jpg", rot: 0.06, tx: 0.12, tz: 0.03 },
  // Lower-right deep — Saturn without rings
  { x:  21.0, y: -3.8, z: -42.0, r: 0.65, tex: "/textures/planets/2k_saturn.jpg",  rot: 0.04, tx: 0.05, tz: 0.08 },
  // Upper-right — tiny distant Mars fragment (visible on mobile & desktop, clear of name)
  { x:  4.6,  y:  5.8, z: -24.0, r: 0.21, tex: "/textures/planets/2k_mars.jpg",    rot: 0.14, tx: 0.18, tz: 0.06 },
  // Far lower-left — Neptune in the depths
  { x: -11.5, y: -5.0, z: -55.0, r: 0.80, tex: "/textures/planets/2k_neptune.jpg", rot: 0.03, tx: 0.07, tz: 0.10 },
  // Mid right, slightly below center
  { x:  26.0, y: -1.2, z: -20.0, r: 0.29, tex: "/textures/planets/2k_saturn.jpg",  rot: 0.11, tx: 0.09, tz: 0.04 },
  // Deep corridor worlds encountered further along the forward scroll journey
  { x: -14.0, y:  3.2, z: -72.0, r: 0.62, tex: "/textures/planets/2k_mars.jpg",    rot: 0.05, tx: 0.10, tz: 0.04 },
  { x:  12.0, y:  4.5, z: -88.0, r: 0.74, tex: "/textures/planets/2k_neptune.jpg", rot: 0.04, tx: 0.06, tz: 0.09 },
];

function SinglePlanet({ def, reduced, revealRef }) {
  const meshRef = useRef(null);
  const tex = useTexture(def.tex);

  // Attenuate brightness with distance so far planets feel genuinely distant
  const color = useMemo(() => {
    const dist = Math.sqrt(def.x ** 2 + def.y ** 2 + def.z ** 2);
    const b = Math.max(0.1, Math.min(0.5, 17 / dist));
    return new THREE.Color(b, b, b);
  }, [def.x, def.y, def.z]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const reveal = revealRef?.current?.earth ?? 1;
    // Hide once passed behind camera
    meshRef.current.visible = reveal > 0.002 && state.camera.position.z > def.z - 2.0;

    if (meshRef.current.material) {
      meshRef.current.material.opacity = reveal;
      meshRef.current.material.transparent = reveal < 0.999;
    }

    if (!reduced) {
      meshRef.current.rotation.y += delta * def.rot;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={[def.x, def.y, def.z]}
      rotation={[def.tx, 0, def.tz]}
    >
      <sphereGeometry args={[def.r, 32, 32]} />
      <meshStandardMaterial
        map={tex}
        roughness={0.88}
        metalness={0.02}
        color={color}
        toneMapped={false}
        transparent
        opacity={0}
      />
    </mesh>
  );
}

export default function DistantPlanets({ reduced = false, revealRef }) {
  return (
    <>
      {PLANET_DEFS.map((def, i) => (
        <SinglePlanet key={i} def={def} reduced={reduced} revealRef={revealRef} />
      ))}
    </>
  );
}

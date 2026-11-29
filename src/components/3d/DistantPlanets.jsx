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

// Each planet: [x, y, z, radius, textureKey, rotSpeed, tiltY, tiltZ]
// Z is negative = ahead of the starting camera; large negative = very far.
// Positions are carefully chosen to avoid Earth's horizon, the name region,
// and each other. Asymmetric to look natural.
const PLANET_DEFS = [
  // Far right mid-distance — Mars-toned warm world (visible on desktop & tablet)
  { x:  14.5, y:  2.1, z: -18.0, r: 0.38, tex: "/textures/planets/2k_mars.jpg",    rot: 0.09, tx: 0.08, tz: 0.05 },
  // Upper-left deep space — Neptune-blue cold giant (visible on mobile & desktop, clear of name)
  { x: -4.2,  y:  4.6, z: -26.0, r: 0.36, tex: "/textures/planets/2k_neptune.jpg", rot: 0.06, tx: 0.12, tz: 0.03 },
  // Lower-right deep — Saturn without rings
  { x:  21.0, y: -3.8, z: -42.0, r: 0.65, tex: "/textures/planets/2k_saturn.jpg",  rot: 0.04, tx: 0.05, tz: 0.08 },
  // Upper-right — tiny distant Mars fragment (visible on mobile & desktop, clear of name)
  { x:  4.6,  y:  5.8, z: -24.0, r: 0.22, tex: "/textures/planets/2k_mars.jpg",    rot: 0.14, tx: 0.18, tz: 0.06 },
  // Far lower-left — Neptune in the depths
  { x: -11.5, y: -5.0, z: -55.0, r: 0.80, tex: "/textures/planets/2k_neptune.jpg", rot: 0.03, tx: 0.07, tz: 0.10 },
  // Mid right, slightly below center
  { x:  26.0, y: -1.2, z: -20.0, r: 0.29, tex: "/textures/planets/2k_saturn.jpg",  rot: 0.11, tx: 0.09, tz: 0.04 },
];

function SinglePlanet({ def, reduced }) {
  const meshRef = useRef(null);
  const tex = useTexture(def.tex);

  // Shared sun-like directional bias — very dim since planets are far away
  const brightness = useMemo(() => {
    const dist = Math.sqrt(def.x ** 2 + def.y ** 2 + def.z ** 2);
    return Math.max(0.08, Math.min(0.55, 18 / dist));
  }, [def.x, def.y, def.z]);

  useFrame((_, delta) => {
    if (!meshRef.current || reduced) return;
    meshRef.current.rotation.y += delta * def.rot;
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
        // Reduce brightness to feel genuinely distant
        color={new THREE.Color(brightness, brightness, brightness)}
        toneMapped={false}
      />
    </mesh>
  );
}

export default function DistantPlanets({ reduced = false }) {
  return (
    <>
      {PLANET_DEFS.map((def, i) => (
        <SinglePlanet key={i} def={def} reduced={reduced} />
      ))}
    </>
  );
}

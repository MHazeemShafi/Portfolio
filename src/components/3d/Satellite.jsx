import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Satellite({ reduced = false, orbitRadius = 3.15, center = [0, -2.55, 0] }) {
  const pivotRef = useRef(null);
  const bodyRef = useRef(null);

  useFrame((state, delta) => {
    if (!pivotRef.current || !bodyRef.current || reduced) return;
    pivotRef.current.rotation.y += delta * 0.14;
    const t = state.clock.elapsedTime;
    bodyRef.current.rotation.z = Math.sin(t * 0.8) * 0.08;
  });

  return (
    <group ref={pivotRef} position={center} rotation={[0.35, 0.4, -0.25]}>
      <group ref={bodyRef} position={[orbitRadius, 0.85, 0.6]} scale={0.14}>
        {/* Main spacecraft bus */}
        <mesh>
          <boxGeometry args={[0.9, 0.7, 0.9]} />
          <meshStandardMaterial color="#d4af37" metalness={0.82} roughness={0.28} />
        </mesh>

        {/* Left solar panel */}
        <mesh position={[-1.65, 0, 0]}>
          <boxGeometry args={[2.1, 0.04, 0.78]} />
          <meshStandardMaterial color="#1d4ed8" metalness={0.6} roughness={0.25} />
        </mesh>

        {/* Right solar panel */}
        <mesh position={[1.65, 0, 0]}>
          <boxGeometry args={[2.1, 0.04, 0.78]} />
          <meshStandardMaterial color="#1d4ed8" metalness={0.6} roughness={0.25} />
        </mesh>

        {/* Parabolic antenna dish */}
        <mesh position={[0, 0.55, 0]} rotation={[0.3, 0, 0]}>
          <coneGeometry args={[0.42, 0.25, 16, 1, true]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.35} />
        </mesh>

        {/* Subtle telemetry beacon */}
        <mesh position={[0, -0.45, 0]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshBasicMaterial color="#60a5fa" />
        </mesh>
      </group>
    </group>
  );
}

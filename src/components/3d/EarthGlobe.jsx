import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPositionNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPositionNormal = normalize((modelViewMatrix * vec4(position, 1.0)).xyz);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPositionNormal;
  uniform vec3 uColor;

  void main() {
    float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
    intensity = clamp(intensity, 0.0, 1.0);
    gl_FragColor = vec4(uColor, intensity * 0.72);
  }
`;

export default function EarthGlobe({
  position = [0, -2.55, 0],
  scale = 2.6,
  reduced = false,
  scrollProgressRef,
}) {
  const groupRef = useRef(null);
  const earthRef = useRef(null);
  const cloudsRef = useRef(null);

  const [colorMap, normalMap, specularMap, cloudsMap] = useTexture([
    "/textures/earth/earth_atmos_2048.jpg",
    "/textures/earth/earth_normal_2048.jpg",
    "/textures/earth/earth_specular_2048.jpg",
    "/textures/earth/earth_clouds_1024.png",
  ]);

  const atmosMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX,
      fragmentShader: ATMOSPHERE_FRAGMENT,
      uniforms: {
        uColor: { value: new THREE.Color("#4d8dff") },
      },
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
  }, []);

  useEffect(() => {
    return () => {
      atmosMaterial.dispose();
    };
  }, [atmosMaterial]);

  useFrame((_, delta) => {
    if (!earthRef.current || !cloudsRef.current || !groupRef.current) return;
    if (!reduced) {
      earthRef.current.rotation.y += delta * 0.045;
      cloudsRef.current.rotation.y += delta * 0.062;
    }

    const scroll = scrollProgressRef?.current ?? 0;
    const targetY = position[1] - scroll * 0.75;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.08;
  });

  return (
    <group ref={groupRef} position={position} scale={scale} rotation={[0.18, -1.1, 0.08]}>
      {/* Earth surface */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhongMaterial
          map={colorMap}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(0.85, 0.85)}
          specularMap={specularMap}
          specular={new THREE.Color("#2b4a78")}
          shininess={14}
        />
      </mesh>

      {/* Subtle cloud layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[1.012, 48, 48]} />
        <meshStandardMaterial
          map={cloudsMap}
          transparent
          opacity={0.34}
          depthWrite={false}
          roughness={1}
        />
      </mesh>

      {/* Atmospheric blue rim */}
      <mesh scale={1.065} material={atmosMaterial}>
        <sphereGeometry args={[1, 48, 48]} />
      </mesh>
    </group>
  );
}

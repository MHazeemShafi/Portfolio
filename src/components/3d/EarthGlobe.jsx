import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  varying vec3 vNormal;
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
    intensity = clamp(intensity, 0.0, 1.0);
    gl_FragColor = vec4(uColor, intensity * uOpacity);
  }
`;

export default function EarthGlobe({
  basePosition = [0, -2.7, 0],
  baseScale = 2.65,
  reduced = false,
  transitionRef,
}) {
  const groupRef = useRef(null);
  const earthRef = useRef(null);
  const cloudsRef = useRef(null);
  const earthMatRef = useRef(null);
  const cloudMatRef = useRef(null);
  const atmosMeshRef = useRef(null);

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
        uOpacity: { value: 0.72 },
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
      earthRef.current.rotation.y += delta * 0.042;
      cloudsRef.current.rotation.y += delta * 0.058;
    }

    const p = transitionRef?.current?.progress ?? 0;

    // 0 -> 0.55: Earth rises slightly & grows as camera approaches
    // 0.55 -> 0.98: Earth fades cleanly as camera travels past it
    const approach = Math.min(1, p / 0.55);
    const fade = p <= 0.52 ? 1 : Math.max(0, 1 - (p - 0.52) / 0.42);

    groupRef.current.visible = fade > 0.01;
    groupRef.current.position.y = basePosition[1] + approach * 1.15;
    groupRef.current.scale.setScalar(baseScale + approach * 0.95);

    if (earthMatRef.current) earthMatRef.current.opacity = fade;
    if (cloudMatRef.current) cloudMatRef.current.opacity = 0.34 * fade;
    if (atmosMeshRef.current?.material?.uniforms?.uOpacity) {
      atmosMeshRef.current.material.uniforms.uOpacity.value = 0.72 * fade;
    }
  });

  return (
    <group ref={groupRef} position={basePosition} scale={baseScale} rotation={[0.18, -1.1, 0.08]}>
      {/* Earth surface */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhongMaterial
          ref={earthMatRef}
          map={colorMap}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(0.85, 0.85)}
          specularMap={specularMap}
          specular={new THREE.Color("#2b4a78")}
          shininess={14}
          transparent
        />
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[1.012, 48, 48]} />
        <meshStandardMaterial
          ref={cloudMatRef}
          map={cloudsMap}
          transparent
          opacity={0.34}
          depthWrite={false}
          roughness={1}
        />
      </mesh>

      {/* Atmospheric blue rim */}
      <mesh ref={atmosMeshRef} scale={1.065} material={atmosMaterial}>
        <sphereGeometry args={[1, 48, 48]} />
      </mesh>
    </group>
  );
}

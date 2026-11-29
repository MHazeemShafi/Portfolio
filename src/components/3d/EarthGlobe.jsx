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
    float intensity = pow(0.58 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 4.2);
    intensity = clamp(intensity, 0.0, 1.0);
    gl_FragColor = vec4(uColor, intensity * uOpacity);
  }
`;

export default function EarthGlobe({
  position = [0, -2.95, 0],
  scale = 2.75,
  reduced = false,
  dragRef,
  revealRef,
}) {
  const groupRef = useRef(null);
  const earthRef = useRef(null);
  const cloudsRef = useRef(null);
  const atmosRef = useRef(null);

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
        uColor: { value: new THREE.Color("#6aa4ff") },
        uOpacity: { value: 0.34 },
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

  useFrame((state, delta) => {
    if (!earthRef.current || !cloudsRef.current || !groupRef.current) return;

    // Earth remains fixed at its original world position [0, -2.95, 0].
    // Once the camera flies forward past z = -3.1, Earth is completely behind the camera.
    const earthReveal = revealRef?.current?.earth ?? 1;
    groupRef.current.visible = earthReveal > 0.002 && state.camera.position.z > position[2] - 3.1;

    if (earthRef.current.material) {
      earthRef.current.material.opacity = earthReveal;
      earthRef.current.material.transparent = earthReveal < 0.999;
    }
    if (cloudsRef.current.material) {
      cloudsRef.current.material.opacity = 0.34 * earthReveal;
    }
    if (atmosRef.current?.material?.uniforms?.uOpacity) {
      atmosRef.current.material.uniforms.uOpacity.value = 0.34 * earthReveal;
    }

    if (dragRef?.current) {
      const d = dragRef.current;
      if (!d.isDragging) {
        earthRef.current.rotation.y += d.velY;
        earthRef.current.rotation.x = THREE.MathUtils.clamp(
          earthRef.current.rotation.x + d.velX,
          -0.45,
          0.45
        );
        d.velY *= 0.93;
        d.velX *= 0.93;
      } else {
        earthRef.current.rotation.y += d.deltaY;
        earthRef.current.rotation.x = THREE.MathUtils.clamp(
          earthRef.current.rotation.x + d.deltaX,
          -0.45,
          0.45
        );
        d.deltaX = 0;
        d.deltaY = 0;
      }
      cloudsRef.current.rotation.y = earthRef.current.rotation.y * 1.05;
    }

    if (!reduced) {
      earthRef.current.rotation.y += delta * 0.045;
      cloudsRef.current.rotation.y += delta * 0.062;
    }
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
          transparent
          opacity={0}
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

      {/* Restrained atmospheric limb */}
      <mesh ref={atmosRef} scale={1.032} material={atmosMaterial}>
        <sphereGeometry args={[1, 48, 48]} />
      </mesh>
    </group>
  );
}

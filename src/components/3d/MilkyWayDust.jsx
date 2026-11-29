import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uReveal;
  uniform vec2 uPointer;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // Subtle deep-parallax shift (smallest rate, behind all star layers)
    vec2 uv = vUv + vec2(uPointer.x * -0.008, uPointer.y * 0.008);

    // Diagonal Milky Way dust band running softly across upper-left to lower-right
    float diag = (uv.x - 0.5) * 0.72 + (uv.y - 0.5) * 0.68;
    float band = exp(-diag * diag * 9.5);

    float n1 = fbm(uv * vec2(3.2, 2.6) + vec2(1.7, 4.1));
    float n2 = fbm(uv * vec2(7.5, 6.2) + vec2(8.3, 2.4));
    float dustLanes = smoothstep(0.36, 0.78, n1) * (0.55 + 0.45 * n2);

    // Faint dark rift along the center of the Milky Way band
    float rift = smoothstep(0.45, 0.75, fbm(uv * vec2(5.0, 4.0) + vec2(3.1, 9.2)));
    float density = band * dustLanes * (1.0 - rift * 0.42);

    // Restrained astronomical tones: pale slate-blue & faint warm cosmic dust
    vec3 coolDust = vec3(0.22, 0.30, 0.46);
    vec3 warmDust = vec3(0.34, 0.31, 0.29);
    vec3 dustColor = mix(coolDust, warmDust, n2 * 0.45);

    // Fine static photographic sensor grain (unobtrusive, no flickering)
    float grain = (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.022;

    float alpha = clamp(density * 0.10 + max(grain, 0.0), 0.0, 0.14) * uReveal;
    vec3 finalCol = clamp(dustColor + grain * 0.6, 0.0, 1.0);

    gl_FragColor = vec4(finalCol, alpha);
  }
`;

export default function MilkyWayDust({ pointerStateRef, revealRef }) {
  const meshRef = useRef(null);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uReveal: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uResolution: { value: new THREE.Vector2(1440, 900) },
        },
      }),
    []
  );

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  useFrame((state) => {
    if (!meshRef.current) return;
    // Keep backdrop far behind the camera's forward position so it never clips
    meshRef.current.position.z = state.camera.position.z - 145;

    const mat = meshRef.current.material;
    if (mat?.uniforms) {
      mat.uniforms.uReveal.value = revealRef?.current?.dust ?? 1;
      if (pointerStateRef?.current) {
        mat.uniforms.uPointer.value.set(
          pointerStateRef.current.x,
          pointerStateRef.current.y
        );
      }
      mat.uniforms.uResolution.value.set(state.size.width, state.size.height);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -140]} renderOrder={-10} frustumCulled={false}>
      <planeGeometry args={[260, 180]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

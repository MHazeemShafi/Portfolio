import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CORRIDOR_DEPTH = 160.0;
const FRONT_OFFSET = 12.0;

const VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReduced;
  uniform float uCameraZ;

  void main() {
    vColor = aColor;

    vec3 pos = position;
    // Seamless infinite Z-corridor wrapping relative to forward camera position
    float relZ = mod(pos.z - uCameraZ - ${FRONT_OFFSET.toFixed(1)}, ${CORRIDOR_DEPTH.toFixed(1)}) + ${FRONT_OFFSET.toFixed(1)} - ${CORRIDOR_DEPTH.toFixed(1)};
    pos.z = uCameraZ + relZ;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = uReduced > 0.5
      ? 0.85
      : 0.72 + 0.28 * sin(uTime * aSpeed + aPhase);
    // Smooth fade-in at far corridor edge so stars never pop in
    float farFade = smoothstep(-148.0, -108.0, relZ);
    vAlpha = twinkle * farFade;

    gl_PointSize = aSize * uPixelRatio * (180.0 / max(-mvPosition.z, 1.0));
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    float core = smoothstep(0.5, 0.05, dist);
    float alpha = pow(core, 1.6) * vAlpha;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

function createStarAttributes(count) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  const white = new THREE.Color("#f5f7ff");
  const blue = new THREE.Color("#7cb2ff");
  const warm = new THREE.Color("#ffd8b0");

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const angle = Math.random() * Math.PI * 2;
    // 22% near-corridor stars for crisp forward parallax, 78% mid-to-deep stars
    const isNear = i % 5 === 0;
    const radial = isNear ? 2.8 + Math.random() * 11.5 : 12 + Math.random() * 78;
    positions[i3] = Math.cos(angle) * radial;
    positions[i3 + 1] = Math.sin(angle) * radial;
    positions[i3 + 2] = FRONT_OFFSET - Math.random() * CORRIDOR_DEPTH;

    const roll = Math.random();
    const c = roll < 0.74 ? white : roll < 0.92 ? blue : warm;
    const brightness = 0.55 + Math.random() * 0.45;
    colors[i3] = c.r * brightness;
    colors[i3 + 1] = c.g * brightness;
    colors[i3 + 2] = c.b * brightness;

    const isBright = Math.random() > 0.965;
    sizes[i] = isBright ? 2.6 + Math.random() * 1.9 : 0.7 + Math.random() * 1.4;
    phases[i] = Math.random() * Math.PI * 2;
    speeds[i] = 0.4 + Math.random() * 1.1;
  }

  return { positions, colors, sizes, phases, speeds };
}

export default function Starfield({ count = 3000, reduced = false }) {
  const pointsRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const hiddenRef = useRef(false);

  const { geometry, material } = useMemo(() => {
    const { positions, colors, sizes, phases, speeds } = createStarAttributes(count);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uReduced: { value: reduced ? 1.0 : 0.0 },
        uCameraZ: { value: 5.2 },
      },
    });

    return { geometry: geo, material: mat };
  }, [count, reduced]);

  useEffect(() => {
    const onPointer = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onTouch = (e) => {
      if (e.touches?.[0]) {
        pointerRef.current.x = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
        pointerRef.current.y = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
      }
    };
    const onVisibility = () => {
      hiddenRef.current = document.hidden;
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    if (!pointsRef.current || hiddenRef.current) return;
    const mat = pointsRef.current.material;
    if (mat?.uniforms?.uCameraZ) {
      mat.uniforms.uCameraZ.value = state.camera.position.z;
    }
    if (!reduced) {
      if (mat?.uniforms?.uTime) {
        mat.uniforms.uTime.value += delta;
      }
      pointsRef.current.rotation.z += delta * 0.005;
    }
    const targetX = pointerRef.current.x * 2.2;
    const targetY = -pointerRef.current.y * 2.2;
    pointsRef.current.position.x += (targetX - pointsRef.current.position.x) * 0.045;
    pointsRef.current.position.y += (targetY - pointsRef.current.position.y) * 0.045;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}

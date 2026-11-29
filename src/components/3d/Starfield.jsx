import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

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

  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = uReduced > 0.5
      ? 0.85
      : 0.72 + 0.28 * sin(uTime * aSpeed + aPhase);
    vAlpha = twinkle;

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
    const r = 24 + Math.random() * 105;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = r * Math.cos(phi) - 22;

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
  const scrollRef = useRef(0);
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
      },
    });

    return { geometry: geo, material: mat };
  }, [count, reduced]);

  useEffect(() => {
    const onScroll = () => {
      scrollRef.current = window.scrollY || 0;
    };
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

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("scroll", onScroll);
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

  useFrame((_, delta) => {
    if (!pointsRef.current || hiddenRef.current) return;
    if (!reduced) {
      const mat = pointsRef.current.material;
      if (mat?.uniforms?.uTime) {
        mat.uniforms.uTime.value += delta;
      }
      pointsRef.current.rotation.y += delta * 0.008;
      pointsRef.current.rotation.x += delta * 0.002;
    }
    const targetX = pointerRef.current.y * 0.045 + scrollRef.current * 0.00012;
    const targetY = pointerRef.current.x * 0.045;
    pointsRef.current.position.x += (targetY * 2.2 - pointsRef.current.position.x) * 0.045;
    pointsRef.current.position.y += (-targetX * 2.2 - pointsRef.current.position.y) * 0.045;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CORRIDOR_DEPTH = 160.0;
const FRONT_OFFSET = 12.0;

const VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aParallax;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  uniform float uPixelRatio;
  uniform float uCameraZ;
  uniform float uReveal;
  uniform vec2 uPointer;

  void main() {
    vColor = aColor;

    vec3 pos = position;
    // Seamless infinite Z-corridor wrapping relative to forward camera position
    float relZ = mod(pos.z - uCameraZ - ${FRONT_OFFSET.toFixed(1)}, ${CORRIDOR_DEPTH.toFixed(1)}) + ${FRONT_OFFSET.toFixed(1)} - ${CORRIDOR_DEPTH.toFixed(1)};
    pos.z = uCameraZ + relZ;

    // 4-direction depth-based parallax: responds to user pointer, returns to 0 when idle.
    // Pointer right (+x) shifts stars left (-x); pointer up (-y) shifts stars down (-y).
    pos.x -= uPointer.x * aParallax;
    pos.y += uPointer.y * aParallax;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Smooth fade-in at far corridor edge so stars never pop in
    float farFade = smoothstep(-148.0, -108.0, relZ);
    vAlpha = aAlpha * farFade * uReveal;

    gl_PointSize = clamp(aSize * uPixelRatio * (175.0 / max(-mvPosition.z, 1.0)), 0.75, 4.5);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    // Crisp astronomical pinpoint falloff (no oversized bloom sprites)
    float core = smoothstep(0.5, 0.06, dist);
    float alpha = pow(core, 2.1) * vAlpha;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

function createStarAttributes(count) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const alphas = new Float32Array(count);
  const parallaxes = new Float32Array(count);

  // Restrained astronomical palette
  const white = new THREE.Color("#f6f7fb");
  const cream = new THREE.Color("#f3ead8");
  const iceBlue = new THREE.Color("#d4e4ff");
  const warmNeutral = new THREE.Color("#e8dfd5");

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const angle = Math.random() * Math.PI * 2;

    // Multi-layer depth distribution:
    // ~18% near-corridor, ~42% mid-depth, ~40% deep field
    const layerRoll = Math.random();
    let radial;
    let parallax;
    if (layerRoll < 0.18) {
      radial = 3.2 + Math.random() * 11.0;
      parallax = 1.65 + Math.random() * 0.75;
    } else if (layerRoll < 0.6) {
      radial = 14.0 + Math.random() * 34.0;
      parallax = 0.85 + Math.random() * 0.65;
    } else {
      radial = 48.0 + Math.random() * 44.0;
      parallax = 0.28 + Math.random() * 0.42;
    }

    let x = Math.cos(angle) * radial;
    let y = Math.sin(angle) * radial;

    // Subtle irregular concentration along the Milky Way diagonal for ~22% of stars
    if (i % 5 === 0) {
      const bandSpread = (Math.random() - 0.5) * 18.0;
      const along = (Math.random() - 0.5) * 110.0;
      x = along * 0.72 - bandSpread * 0.68;
      y = along * 0.68 + bandSpread * 0.72;
    }

    positions[i3] = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = FRONT_OFFSET - Math.random() * CORRIDOR_DEPTH;

    const cRoll = Math.random();
    const c =
      cRoll < 0.64
        ? white
        : cRoll < 0.82
          ? cream
          : cRoll < 0.94
            ? iceBlue
            : warmNeutral;

    const brightness = 0.42 + Math.pow(Math.random(), 1.6) * 0.58;
    colors[i3] = c.r * brightness;
    colors[i3 + 1] = c.g * brightness;
    colors[i3 + 2] = c.b * brightness;

    // Power-law size distribution: vast majority tiny pinpoints, rare slightly larger specks
    const sRoll = Math.random();
    if (sRoll > 0.978) {
      sizes[i] = 2.0 + Math.random() * 0.9; // rare brighter speck
      alphas[i] = 0.82 + Math.random() * 0.18;
    } else if (sRoll > 0.86) {
      sizes[i] = 1.15 + Math.random() * 0.55; // medium micro-star
      alphas[i] = 0.62 + Math.random() * 0.28;
    } else {
      sizes[i] = 0.48 + Math.random() * 0.58; // dominant pinpoint stars
      alphas[i] = 0.38 + Math.random() * 0.44;
    }

    parallaxes[i] = parallax;
  }

  return { positions, colors, sizes, alphas, parallaxes };
}

export default function Starfield({
  count = 5800,
  reduced = false,
  revealRef,
  pointerStateRef,
}) {
  const pointsRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const lastMoveRef = useRef(0);
  const hiddenRef = useRef(false);

  const { geometry, material } = useMemo(() => {
    const { positions, colors, sizes, alphas, parallaxes } = createStarAttributes(count);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));
    geo.setAttribute("aParallax", new THREE.BufferAttribute(parallaxes, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uCameraZ: { value: 5.2 },
        uReveal: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
      },
    });

    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(() => {
    const onPointer = (e) => {
      if (reduced) return;
      targetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
      lastMoveRef.current = performance.now();
    };
    const onTouch = (e) => {
      if (reduced) return;
      if (e.touches?.[0]) {
        targetRef.current.x = (e.touches[0].clientX / window.innerWidth - 0.5) * 1.4;
        targetRef.current.y = (e.touches[0].clientY / window.innerHeight - 0.5) * 1.4;
        lastMoveRef.current = performance.now();
      }
    };
    const onPointerLeave = () => {
      targetRef.current.x = 0;
      targetRef.current.y = 0;
    };
    const onVisibility = () => {
      hiddenRef.current = document.hidden;
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    if (!pointsRef.current || hiddenRef.current) return;
    const mat = pointsRef.current.material;
    if (!mat?.uniforms) return;

    mat.uniforms.uCameraZ.value = state.camera.position.z;
    mat.uniforms.uReveal.value = revealRef?.current?.stars ?? 1;

    // When idle (>140ms since last pointer move), smoothly return to neutral (0, 0).
    // No automatic drift or rotation when idle.
    const isIdle = performance.now() - lastMoveRef.current > 140;
    const tx = reduced || isIdle ? 0 : targetRef.current.x;
    const ty = reduced || isIdle ? 0 : targetRef.current.y;

    const prevX = currentRef.current.x;
    const prevY = currentRef.current.y;
    const lerpRate = isIdle ? 0.032 : 0.06;
    currentRef.current.x += (tx - currentRef.current.x) * lerpRate;
    currentRef.current.y += (ty - currentRef.current.y) * lerpRate;

    mat.uniforms.uPointer.value.set(currentRef.current.x, currentRef.current.y);

    if (pointerStateRef?.current) {
      const vx = currentRef.current.x - prevX;
      const vy = currentRef.current.y - prevY;
      pointerStateRef.current.x = currentRef.current.x;
      pointerStateRef.current.y = currentRef.current.y;
      pointerStateRef.current.activity = Math.min(
        1,
        Math.hypot(currentRef.current.x, currentRef.current.y) * 0.45 +
          Math.hypot(vx, vy) * 18
      );
    }
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import * as THREE from "three";

const RIM_VERT = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RIM_FRAG = /* glsl */ `
  varying vec3 vNormal;
  uniform vec3 uColor;
  uniform float uIntensity;
  void main() {
    float rim = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
    gl_FragColor = vec4(uColor, clamp(rim, 0.0, 1.0) * uIntensity);
  }
`;

function createPlanetTexture(primaryHex, secondaryHex, type) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 512, 256);
  grad.addColorStop(0, primaryHex);
  grad.addColorStop(0.5, secondaryHex);
  grad.addColorStop(1, primaryHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle latitude bands & atmospheric eddies
  const bandCount = type === "terrestrial" ? 14 : 22;
  for (let i = 0; i < bandCount; i++) {
    const y = (i / bandCount) * 256;
    const h = 4 + (i % 5) * 3;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.06)" : "rgba(4,6,12,0.12)";
    ctx.fillRect(0, y, 512, h);
  }

  // Organic surface patches
  for (let i = 0; i < 42; i++) {
    const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * 512;
    const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * 256;
    const rx = 18 + (i % 6) * 10;
    const ry = 8 + (i % 4) * 5;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,0.07)" : "rgba(4,6,12,0.1)";
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export default function ProjectPlanet({
  project,
  isSelected,
  isDimmed,
  onSelect,
  reduced = false,
}) {
  const groupRef = useRef(null);
  const meshRef = useRef(null);
  const cloudsRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const { planet } = project;
  const bumpMap = useTexture("/textures/planets/moon_1024.jpg");
  const cloudsMap = useTexture("/textures/earth/earth_clouds_1024.png");

  const surfaceTex = useMemo(
    () => createPlanetTexture(planet.primaryColor, planet.secondaryColor, planet.type),
    [planet.primaryColor, planet.secondaryColor, planet.type]
  );

  const atmosMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: RIM_VERT,
        fragmentShader: RIM_FRAG,
        uniforms: {
          uColor: { value: new THREE.Color(planet.atmosphereColor) },
          uIntensity: { value: 0.65 },
        },
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    [planet.atmosphereColor]
  );

  useEffect(() => {
    return () => {
      surfaceTex.dispose();
      atmosMat.dispose();
    };
  }, [surfaceTex, atmosMat]);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((state, delta) => {
    if (!meshRef.current || !groupRef.current) return;
    if (!reduced) {
      meshRef.current.rotation.y += delta * planet.rotationSpeed;
      if (cloudsRef.current) {
        cloudsRef.current.rotation.y += delta * (planet.rotationSpeed * 1.35);
      }
      const bob = Math.sin(state.clock.elapsedTime * 0.7 + planet.position[0]) * 0.08;
      groupRef.current.position.y = planet.position[1] + bob;
    }

    const targetScale = isSelected ? 1.18 : hovered ? 1.07 : isDimmed ? 0.88 : 1.0;
    const s = groupRef.current.scale.x + (targetScale - groupRef.current.scale.x) * 0.1;
    groupRef.current.scale.setScalar(s);
  });

  return (
    <group
      ref={groupRef}
      position={planet.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(project.slug);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Core sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[planet.radius, 48, 48]} />
        <meshStandardMaterial
          map={surfaceTex}
          bumpMap={bumpMap}
          bumpScale={planet.type === "terrestrial" ? 0.045 : 0.015}
          roughness={planet.type === "terrestrial" ? 0.85 : 0.62}
          metalness={0.08}
        />
      </mesh>

      {/* Cloud shell (AirMesh) */}
      {planet.clouds && (
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[planet.radius * 1.022, 36, 36]} />
          <meshStandardMaterial
            map={cloudsMap}
            transparent
            opacity={0.32}
            depthWrite={false}
            roughness={1}
          />
        </mesh>
      )}

      {/* Planetary ring (NexSight) */}
      {planet.rings && (
        <mesh rotation={[Math.PI / 2.35, 0.28, 0]}>
          <ringGeometry args={[planet.radius * 1.35, planet.radius * 1.9, 64]} />
          <meshStandardMaterial
            color={planet.secondaryColor}
            transparent
            opacity={0.38}
            side={THREE.DoubleSide}
            roughness={0.7}
          />
        </mesh>
      )}

      {/* Atmospheric glow */}
      <mesh scale={planet.radius * 1.09} material={atmosMat}>
        <sphereGeometry args={[1, 32, 32]} />
      </mesh>

      {/* Selection / hover orbital indicator */}
      {(hovered || isSelected) && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[planet.radius * 1.26, planet.radius * 1.28, 64]} />
          <meshBasicMaterial
            color="#7eb6ff"
            transparent
            opacity={isSelected ? 0.85 : 0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Floating planet label */}
      <Html
        position={[0, -(planet.radius + 0.52), 0]}
        center
        style={{ pointerEvents: "none" }}
      >
        <div className={`planet-label${isSelected ? " is-selected" : ""}${hovered ? " is-hovered" : ""}`}>
          <span className="planet-label-num">{project.number}</span>
          <span className="planet-label-name">{project.name}</span>
        </div>
      </Html>
    </group>
  );
}

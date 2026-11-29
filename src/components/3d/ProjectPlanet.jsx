import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import * as THREE from "three";

const _screenVec = new THREE.Vector3();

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

function createRadialRingGeometry(innerRadius, outerRadius, segments = 72) {
  const geo = new THREE.RingGeometry(innerRadius, outerRadius, segments);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const radius = v.length();
    const u = (radius - innerRadius) / (outerRadius - innerRadius);
    uv.setXY(i, u, 0.5);
  }
  return geo;
}

export default function ProjectPlanet({ project, reduced = false }) {
  const groupRef = useRef(null);
  const meshRef = useRef(null);
  const cloudsRef = useRef(null);
  const atmosRef = useRef(null);
  const leaveTimerRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [flippedAbove, setFlippedAbove] = useState(false);

  const { planet } = project;

  const surfaceTex = useTexture(planet.texture);
  const bumpMap = useTexture("/textures/planets/moon_1024.jpg");
  const cloudsMap = useTexture("/textures/earth/earth_clouds_1024.png");
  const ringMap = useTexture(planet.ringTexture || "/textures/planets/2k_saturn_ring_alpha.png");

  const ringGeo = useMemo(() => {
    if (!planet.rings) return null;
    return createRadialRingGeometry(planet.radius * 1.32, planet.radius * 2.18, 72);
  }, [planet.rings, planet.radius]);

  const atmosMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: RIM_VERT,
        fragmentShader: RIM_FRAG,
        uniforms: {
          uColor: { value: new THREE.Color(planet.atmosphereColor) },
          uIntensity: { value: 0.48 },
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
      if (ringGeo) ringGeo.dispose();
      atmosMat.dispose();
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, [ringGeo, atmosMat]);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  const cancelLeave = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  const handleEnter = () => {
    cancelLeave();
    setHovered(true);
  };

  const handleLeave = () => {
    cancelLeave();
    leaveTimerRef.current = setTimeout(() => setHovered(false), 140);
  };

  const openRepository = () => {
    window.open(project.repository, "_blank", "noopener,noreferrer");
  };

  useFrame((state, delta) => {
    if (!meshRef.current || !groupRef.current) return;
    if (!reduced) {
      meshRef.current.rotation.y += delta * planet.rotationSpeed;
      if (cloudsRef.current) {
        cloudsRef.current.rotation.y += delta * (planet.rotationSpeed * 1.35);
      }
      const bob = Math.sin(state.clock.elapsedTime * 0.65 + planet.position[0]) * 0.07;
      groupRef.current.position.y = planet.position[1] + bob;
    }

    const targetScale = hovered ? 1.08 : 1.0;
    const s = groupRef.current.scale.x + (targetScale - groupRef.current.scale.x) * 0.1;
    groupRef.current.scale.setScalar(s);

    if (atmosRef.current?.material?.uniforms?.uIntensity) {
      const targetRim = hovered ? 0.85 : 0.45;
      atmosRef.current.material.uniforms.uIntensity.value +=
        (targetRim - atmosRef.current.material.uniforms.uIntensity.value) * 0.1;
    }

    // Viewport-aware card flip: project card-anchor world position to screen space.
    // The Html anchor sits at [planet.x, planet.y - (radius + 0.45), planet.z].
    _screenVec.set(
      planet.position[0],
      planet.position[1] - (planet.radius + 0.45),
      planet.position[2]
    );
    _screenVec.project(state.camera);
    // Convert NDC y to CSS pixel (top of viewport = 0, bottom = window.innerHeight)
    const screenY = (1 - (_screenVec.y + 1) / 2) * window.innerHeight;
    // Estimated card height (px): pill + gap + card = ~180px
    const CARD_H = 182;
    setFlippedAbove(screenY + CARD_H + 24 > window.innerHeight);
  });

  return (
    <group
      ref={groupRef}
      position={planet.position}
      onClick={(e) => {
        e.stopPropagation();
        openRepository();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        handleEnter();
      }}
      onPointerOut={() => handleLeave()}
    >
      {/* Core textured sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[planet.radius, 64, 64]} />
        <meshStandardMaterial
          map={surfaceTex}
          bumpMap={planet.type === "mars" ? bumpMap : undefined}
          bumpScale={planet.type === "mars" ? 0.035 : 0}
          roughness={planet.type === "mars" ? 0.86 : 0.72}
          metalness={0.04}
        />
      </mesh>

      {/* Subtle cloud layer for AirMesh */}
      {planet.clouds && (
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[planet.radius * 1.018, 48, 48]} />
          <meshStandardMaterial
            map={cloudsMap}
            transparent
            opacity={0.26}
            depthWrite={false}
            roughness={1}
          />
        </mesh>
      )}

      {/* Proportioned Saturn-style ring for NexSight */}
      {planet.rings && ringGeo && (
        <mesh geometry={ringGeo} rotation={[Math.PI / 2.3, 0.25, 0]}>
          <meshStandardMaterial
            map={ringMap}
            transparent
            opacity={0.82}
            side={THREE.DoubleSide}
            roughness={0.8}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Restrained atmospheric rim */}
      <mesh ref={atmosRef} scale={planet.radius * 1.075} material={atmosMat}>
        <sphereGeometry args={[1, 32, 32]} />
      </mesh>

      {/* Always-visible minimal planet name + hover description tooltip */}
      <Html
        position={[0, -(planet.radius + 0.45), 0]}
        center
        zIndexRange={[30, 0]}
      >
        <div
          className={`planet-anchor-wrap${hovered ? " is-hovered" : ""}`}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          <a
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="planet-name-pill cursor-target"
            aria-label={`${project.name} — open GitHub repository`}
          >
            <span className="planet-label-num">{project.number}</span>
            <span className="planet-label-name">{project.name}</span>
          </a>

          <a
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            className={`planet-hover-card cursor-target${hovered ? " is-visible" : ""}${flippedAbove ? " is-above" : ""}`}
            tabIndex={hovered ? 0 : -1}
            aria-hidden={!hovered}
          >
            <span className="planet-hover-cat">
              {project.number} · {project.category}
            </span>
            <strong className="planet-hover-title">{project.name}</strong>
            <p className="planet-hover-desc">{project.shortDesc}</p>
            {project.event ? (
              <span className="planet-hover-meta">
                {project.event} · {project.role}
              </span>
            ) : (
              <span className="planet-hover-meta">{project.metaLine}</span>
            )}
          </a>
        </div>
      </Html>
    </group>
  );
}

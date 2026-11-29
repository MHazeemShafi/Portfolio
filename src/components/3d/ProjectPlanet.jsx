import { useCallback, useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import * as THREE from "three";

const _worldPos = new THREE.Vector3();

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

export default function ProjectPlanet({
  project,
  reduced = false,
  hovered = false,
  onEnter,
  onLeave,
  onCoords,
}) {
  const groupRef = useRef(null);
  const meshRef = useRef(null);
  const cloudsRef = useRef(null);
  const atmosRef = useRef(null);
  const pillRef = useRef(null);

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
    };
  }, [ringGeo, atmosMat]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = "pointer";
      if (pillRef.current) {
        const pr = pillRef.current.getBoundingClientRect();
        onCoords({
          x: pr.left + pr.width / 2,
          y: pr.top + pr.height / 2,
          h: pr.height,
        });
      }
      return () => {
        document.body.style.cursor = "";
      };
    }
    return undefined;
  }, [hovered, onCoords]);

  const openRepository = useCallback(() => {
    window.open(project.repository, "_blank", "noopener,noreferrer");
  }, [project.repository]);

  const isCoarsePointer = () =>
    typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;

  const handlePlanetClick = useCallback(
    (e) => {
      e.stopPropagation();
      if (isCoarsePointer() && !hovered) {
        onEnter(project.slug);
        return;
      }
      openRepository();
    },
    [hovered, onEnter, project.slug, openRepository]
  );

  const handlePillClick = useCallback(
    (e) => {
      if (isCoarsePointer() && !hovered) {
        e.preventDefault();
        onEnter(project.slug);
      }
    },
    [hovered, onEnter, project.slug]
  );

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

    if (hovered) {
      if (pillRef.current) {
        const pr = pillRef.current.getBoundingClientRect();
        onCoords({
          x: pr.left + pr.width / 2,
          y: pr.top + pr.height / 2,
          h: pr.height,
        });
      } else {
        const bobOffset = reduced
          ? 0
          : Math.sin(state.clock.elapsedTime * 0.65 + planet.position[0]) * 0.07;
        _worldPos.set(
          planet.position[0],
          planet.position[1] + bobOffset - (planet.radius + 0.45),
          planet.position[2]
        );
        _worldPos.project(state.camera);
        const canvasRect = state.gl.domElement.getBoundingClientRect();
        onCoords({
          x: canvasRect.left + (_worldPos.x * 0.5 + 0.5) * canvasRect.width,
          y: canvasRect.top + (1 - (_worldPos.y * 0.5 + 0.5)) * canvasRect.height,
          h: 28,
        });
      }
    }
  });

  return (
    <group
      ref={groupRef}
      position={planet.position}
      onClick={handlePlanetClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        onEnter(project.slug);
      }}
      onPointerOut={() => onLeave()}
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

      {/* Name pill — stays inside drei Html */}
      <Html
        position={[0, -(planet.radius + 0.45), 0]}
        center
        zIndexRange={[30, 0]}
      >
        <div
          className={`planet-anchor-wrap${hovered ? " is-hovered" : ""}`}
          data-planet-slug={project.slug}
          onMouseEnter={() => onEnter(project.slug)}
          onMouseLeave={() => onLeave()}
        >
          <a
            ref={pillRef}
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="planet-name-pill cursor-target"
            aria-label={`${project.name} — open GitHub repository`}
            onClick={handlePillClick}
          >
            <span className="planet-label-num">{project.number}</span>
            <span className="planet-label-name">{project.name}</span>
          </a>
        </div>
      </Html>
    </group>
  );
}

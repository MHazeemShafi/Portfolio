import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import { isWebGLAvailable, prefersReducedMotion } from "../utils/webgl";

const TAN_HALF_FOV = Math.tan(THREE.MathUtils.degToRad(22));

function ResponsiveSkillsCamera({ radius }) {
  useFrame((state) => {
    const cam = state.camera;
    const aspect = state.size.width / Math.max(1, state.size.height);
    const requiredZ = Math.max(8.2, (radius * 1.48) / (Math.min(aspect, 1.4) * TAN_HALF_FOV));
    if (Math.abs(cam.position.z - requiredZ) > 0.01) {
      cam.position.z += (requiredZ - cam.position.z) * 0.25;
      cam.updateProjectionMatrix();
    }
  });

  return null;
}

const ACCENT_MAP = {
  blue: "#7eb6ff",
  teal: "#5eead4",
  violet: "#a78bfa",
  warm: "#f4a261",
};

function fibonacciSpherePositions(count, radius) {
  const pts = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    pts.push([
      Math.cos(theta) * r * radius,
      y * radius * 0.86,
      Math.sin(theta) * r * radius,
    ]);
  }
  return pts;
}

function ConstellationGroup({ skills, activeCategory, radius, rotationRef, velocityRef, isDraggingRef, reduced }) {
  const groupRef = useRef(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const positions = useMemo(
    () => fibonacciSpherePositions(skills.length, radius),
    [skills.length, radius]
  );

  // Subtle constellation edges connecting adjacent nodes in the same category
  const edges = useMemo(() => {
    const lines = [];
    for (let i = 0; i < skills.length; i++) {
      for (let j = i + 1; j < skills.length; j++) {
        if (skills[i].category === skills[j].category) {
          const p1 = new THREE.Vector3(...positions[i]);
          const p2 = new THREE.Vector3(...positions[j]);
          if (p1.distanceTo(p2) < radius * 1.25) {
            lines.push({
              key: `${skills[i].name}-${skills[j].name}`,
              points: [positions[i], positions[j]],
              category: skills[i].category,
            });
          }
        }
      }
    }
    return lines;
  }, [skills, positions, radius]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!isDraggingRef.current) {
      if (!reduced && Math.abs(velocityRef.current.y) < 0.0005) {
        rotationRef.current.y += delta * 0.12;
      }
      rotationRef.current.y += velocityRef.current.y;
      rotationRef.current.x += velocityRef.current.x;
      velocityRef.current.x *= 0.93;
      velocityRef.current.y *= 0.93;
    }

    // Clamp pitch so constellation stays balanced
    rotationRef.current.x = Math.max(-0.85, Math.min(0.85, rotationRef.current.x));

    groupRef.current.rotation.y = rotationRef.current.y;
    groupRef.current.rotation.x = rotationRef.current.x;
  });

  return (
    <group ref={groupRef}>
      {/* Subtle wire sphere core */}
      <mesh>
        <sphereGeometry args={[radius * 0.68, 24, 18]} />
        <meshBasicMaterial color="#4d8dff" wireframe transparent opacity={0.045} />
      </mesh>

      {/* Constellation lines */}
      {edges.map((edge) => {
        const matches = activeCategory === "ALL" || edge.category === activeCategory;
        return (
          <Line
            key={edge.key}
            points={edge.points}
            color="#5ea8ff"
            lineWidth={0.8}
            transparent
            opacity={matches ? 0.14 : 0.03}
          />
        );
      })}

      {/* Skill typography nodes */}
      {skills.map((skill, idx) => {
        const pos = positions[idx];
        const matches = activeCategory === "ALL" || skill.category === activeCategory;
        const isHovered = hoveredSkill === skill.name;
        const color = ACCENT_MAP[skill.accent] || "#f4f6fb";

        return (
          <Html
            key={skill.name}
            position={pos}
            center
            distanceFactor={8.2}
            zIndexRange={[20, 0]}
          >
            <span
              className={`skill-node cursor-target skill-node--tier-${skill.tier}${matches ? " is-match" : " is-dimmed"}${isHovered ? " is-hovered" : ""}`}
              style={{ "--node-accent": color }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              {skill.name}
            </span>
          </Html>
        );
      })}
    </group>
  );
}

export default function SkillsScene({ skills, activeCategory }) {
  const [webgl] = useState(() => isWebGLAvailable());
  const [reduced] = useState(() => prefersReducedMotion());
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  const rotationRef = useRef({ x: 0.12, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!webgl) {
    return (
      <div className="skills-fallback-cloud" role="list" aria-label="Skills">
        {skills.map((skill) => {
          const matches = activeCategory === "ALL" || skill.category === activeCategory;
          return (
            <span
              key={skill.name}
              role="listitem"
              className={`skill-node skill-node--tier-${skill.tier}${matches ? " is-match" : " is-dimmed"}`}
              style={{ "--node-accent": ACCENT_MAP[skill.accent] || "#f4f6fb" }}
            >
              {skill.name}
            </span>
          );
        })}
      </div>
    );
  }

  const onPointerDown = (e) => {
    isDraggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    const vx = dy * 0.005;
    const vy = dx * 0.0055;
    rotationRef.current.x += vx;
    rotationRef.current.y += vy;
    velocityRef.current = { x: vx, y: vy };
  };

  const onPointerUp = (e) => {
    isDraggingRef.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div
      className="skills-canvas-stage"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, isMobile ? 9.4 : 8.2], fov: 44 }}
      >
        <ResponsiveSkillsCamera radius={isMobile ? 2.65 : 3.2} />
        <Suspense fallback={null}>
          <ConstellationGroup
            skills={skills}
            activeCategory={activeCategory}
            radius={isMobile ? 2.65 : 3.2}
            rotationRef={rotationRef}
            velocityRef={velocityRef}
            isDraggingRef={isDraggingRef}
            reduced={reduced}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const EVENT_TYPES = ["satellite", "ufo", "comet"];

function spawnEvent() {
  const type = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)];
  const fromLeft = Math.random() > 0.5;
  const dir = fromLeft ? 1 : -1;
  const startX = dir * -22;
  const endX = dir * 22;
  const startY = (Math.random() - 0.5) * 10;
  const endY = startY + (Math.random() - 0.5) * 6;
  const z = -16 - Math.random() * 14;
  const duration = type === "comet" ? 3.2 + Math.random() * 1.4 : 6.0 + Math.random() * 2.5;
  const scale = type === "comet" ? 0.55 + Math.random() * 0.25 : 0.45 + Math.random() * 0.2;

  return {
    type,
    startX,
    endX,
    startY,
    endY,
    z,
    duration,
    elapsed: 0,
    scale,
  };
}

export default function AmbientSpaceEvents({ reduced = false }) {
  const groupRef = useRef(null);
  const satRef = useRef(null);
  const ufoRef = useRef(null);
  const cometRef = useRef(null);

  const stateRef = useRef({
    active: null,
    cooldown: 5.5, // first event ~5.5s, then randomized 7-10s
  });

  const hiddenRef = useRef(false);

  useEffect(() => {
    const onVisibility = () => {
      hiddenRef.current = document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const cometAngle = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    if (reduced || hiddenRef.current) return;
    const clampedDelta = Math.min(delta, 0.1);
    const st = stateRef.current;

    if (!st.active) {
      st.cooldown -= clampedDelta;
      if (st.cooldown <= 0) {
        st.active = spawnEvent();
      }
      if (satRef.current) satRef.current.visible = false;
      if (ufoRef.current) ufoRef.current.visible = false;
      if (cometRef.current) cometRef.current.visible = false;
      return;
    }

    const ev = st.active;
    ev.elapsed += clampedDelta;
    const t = ev.elapsed / ev.duration;

    if (t >= 1) {
      st.active = null;
      st.cooldown = 7 + Math.random() * 3; // 7-10 seconds randomized interval
      if (satRef.current) satRef.current.visible = false;
      if (ufoRef.current) ufoRef.current.visible = false;
      if (cometRef.current) cometRef.current.visible = false;
      return;
    }

    const x = THREE.MathUtils.lerp(ev.startX, ev.endX, t);
    const y = THREE.MathUtils.lerp(ev.startY, ev.endY, t);

    if (satRef.current) satRef.current.visible = ev.type === "satellite";
    if (ufoRef.current) ufoRef.current.visible = ev.type === "ufo";
    if (cometRef.current) cometRef.current.visible = ev.type === "comet";

    if (ev.type === "satellite" && satRef.current) {
      satRef.current.position.set(x, y, ev.z);
      satRef.current.scale.setScalar(ev.scale);
      satRef.current.rotation.y += clampedDelta * 0.6;
      satRef.current.rotation.z = 0.25;
    } else if (ev.type === "ufo" && ufoRef.current) {
      ufoRef.current.position.set(x, y + Math.sin(t * Math.PI * 3) * 0.35, ev.z);
      ufoRef.current.scale.setScalar(ev.scale);
      ufoRef.current.rotation.y += clampedDelta * 1.4;
    } else if (ev.type === "comet" && cometRef.current) {
      cometRef.current.position.set(x, y, ev.z);
      cometRef.current.scale.setScalar(ev.scale);
      cometAngle.set(ev.endX - ev.startX, ev.endY - ev.startY, 0).normalize();
      const angle = Math.atan2(cometAngle.y, cometAngle.x);
      cometRef.current.rotation.z = angle;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Distant Satellite */}
      <group ref={satRef} visible={false}>
        <mesh>
          <boxGeometry args={[0.42, 0.28, 0.35]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[-0.75, 0, 0]}>
          <boxGeometry args={[0.9, 0.03, 0.32]} />
          <meshStandardMaterial color="#2563eb" metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh position={[0.75, 0, 0]}>
          <boxGeometry args={[0.9, 0.03, 0.32]} />
          <meshStandardMaterial color="#2563eb" metalness={0.6} roughness={0.25} />
        </mesh>
      </group>

      {/* Distant UFO */}
      <group ref={ufoRef} visible={false}>
        <mesh scale={[1, 0.26, 1]}>
          <sphereGeometry args={[0.62, 20, 14]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.14, 0]}>
          <sphereGeometry args={[0.26, 16, 12]} />
          <meshBasicMaterial color="#7eb6ff" transparent opacity={0.65} />
        </mesh>
      </group>

      {/* Distant Comet with glowing tail */}
      <group ref={cometRef} visible={false}>
        <mesh>
          <sphereGeometry args={[0.14, 12, 12]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>
        <mesh position={[-1.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.16, 2.8, 12, 1, true]} />
          <meshBasicMaterial
            color="#7eb6ff"
            transparent
            opacity={0.32}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}

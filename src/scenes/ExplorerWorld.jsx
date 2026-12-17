import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

export const LOCATIONS = [
  { id: "about", title: "About", subtitle: "A little about me", position: [-5.8, 0, -3.8], color: "#e7b978" },
  { id: "education", title: "Education", subtitle: "Where I'm learning", position: [-3.2, 0, 5.2], color: "#8eb9d6" },
  { id: "skills", title: "Workshop", subtitle: "Tools of the trade", position: [4.8, 0, 4.2], color: "#a9c49b" },
  { id: "projects", title: "Projects", subtitle: "Things I've built", position: [6.2, 0, -2.4], color: "#d69c83" },
  { id: "contact", title: "Contact", subtitle: "Let's talk", position: [0, 0, -7.1], color: "#c2a8d9" },
];

function Ground() {
  const stones = useMemo(() => Array.from({ length: 42 }, (_, i) => {
    const a = i * 2.399, r = 2.2 + (i % 8) * 0.72;
    return [Math.cos(a) * r, 0.075, Math.sin(a) * r, 0.24 + (i % 3) * 0.08];
  }), []);
  return <group>
    <mesh receiveShadow rotation-x={-Math.PI / 2} position-y={-0.08}>
      <circleGeometry args={[14, 72]} />
      <meshStandardMaterial color="#718b68" roughness={1} />
    </mesh>
    <mesh rotation-x={-Math.PI / 2} position-y={-0.13}>
      <circleGeometry args={[17, 72]} />
      <meshStandardMaterial color="#314b45" roughness={1} />
    </mesh>
    <mesh rotation-x={-Math.PI / 2} position-y={-0.02}>
      <circleGeometry args={[5.2, 64]} />
      <meshStandardMaterial color="#c4b18e" roughness={1} />
    </mesh>
    {stones.map(([x,y,z,s],i) => <mesh key={i} position={[x,y,z]} rotation-x={-Math.PI/2} rotation-z={i*.17}>
      <circleGeometry args={[s, 7]} /><meshStandardMaterial color={i%2 ? "#b9aa8a" : "#d1c1a0"} roughness={1}/>
    </mesh>)}
    {Array.from({length:18},(_,i)=><group key={i} position={[Math.cos(i*2.4)*11,0,Math.sin(i*2.4)*11]}>
      <mesh position={[0,.42,0]} castShadow><coneGeometry args={[.62,1.15,7]}/><meshStandardMaterial color={i%2?"#526f55":"#607e5c"}/></mesh>
      <mesh position={[0,.12,0]}><cylinderGeometry args={[.12,.18,.3,6]}/><meshStandardMaterial color="#6c503b"/></mesh>
    </group>)}
  </group>;
}

function Human({ groupRef, movingRef }) {
  const leftLeg = useRef(), rightLeg = useRef(), leftArm = useRef(), rightArm = useRef(), torso = useRef();
  useFrame(({clock}) => {
    const t = clock.elapsedTime * 9;
    const swing = movingRef.current ? Math.sin(t) * .48 : Math.sin(clock.elapsedTime * 1.5) * .025;
    if(leftLeg.current) leftLeg.current.rotation.x = swing;
    if(rightLeg.current) rightLeg.current.rotation.x = -swing;
    if(leftArm.current) leftArm.current.rotation.x = -swing * .7;
    if(rightArm.current) rightArm.current.rotation.x = swing * .7;
    if(torso.current) torso.current.position.y = 1.13 + (movingRef.current ? Math.abs(Math.sin(t*2))*.025 : Math.sin(clock.elapsedTime*1.5)*.012);
  });
  return <group ref={groupRef}>
    <group ref={torso} position-y={1.13}>
      <mesh castShadow><capsuleGeometry args={[.28,.48,5,8]}/><meshStandardMaterial color="#d8a56e" roughness={.86}/></mesh>
      <mesh position={[0,.56,0]} castShadow><sphereGeometry args={[.205,12,10]}/><meshStandardMaterial color="#c78e68" roughness={.9}/></mesh>
      <mesh position={[0,.73,-.025]}><sphereGeometry args={[.205,12,8,0,Math.PI*2,0,Math.PI*.48]}/><meshStandardMaterial color="#332b28" roughness={1}/></mesh>
      <mesh position={[0,.04,.29]}><boxGeometry args={[.28,.3,.08]}/><meshStandardMaterial color="#e7d9bf" roughness={1}/></mesh>
      <group ref={leftArm} position={[-.34,.23,0]}><mesh position-y={-.22} castShadow><capsuleGeometry args={[.09,.35,4,7]}/><meshStandardMaterial color="#c78e68"/></mesh></group>
      <group ref={rightArm} position={[.34,.23,0]}><mesh position-y={-.22} castShadow><capsuleGeometry args={[.09,.35,4,7]}/><meshStandardMaterial color="#c78e68"/></mesh></group>
    </group>
    <group ref={leftLeg} position={[-.14,.77,0]}><mesh position-y={-.34} castShadow><capsuleGeometry args={[.105,.43,4,7]}/><meshStandardMaterial color="#354b62"/></mesh><mesh position={[0,-.62,.08]} castShadow><boxGeometry args={[.2,.12,.34]}/><meshStandardMaterial color="#302e2b"/></mesh></group>
    <group ref={rightLeg} position={[.14,.77,0]}><mesh position-y={-.34} castShadow><capsuleGeometry args={[.105,.43,4,7]}/><meshStandardMaterial color="#354b62"/></mesh><mesh position={[0,-.62,.08]} castShadow><boxGeometry args={[.2,.12,.34]}/><meshStandardMaterial color="#302e2b"/></mesh></group>
  </group>;
}

function Landmark({ item, active, onSelect }) {
  const p = item.position;
  return <group position={p}>
    <mesh position-y={.38} castShadow><cylinderGeometry args={[.78,.92,.76,8]}/><meshStandardMaterial color="#d5c5a5" roughness={1}/></mesh>
    <mesh position-y={.94} castShadow><cylinderGeometry args={[.82,.82,.12,8]}/><meshStandardMaterial color={item.color} roughness={.8}/></mesh>
    <mesh position={[0,1.35,0]} castShadow><octahedronGeometry args={[.22,0]}/><meshStandardMaterial color={item.color} emissive={item.color} emissiveIntensity={.15}/></mesh>
    <Html position={[0,1.85,0]} center distanceFactor={12} occlude={false}>
      <button className={`world-marker ${active ? "is-near" : ""}`} onClick={() => onSelect(item.id)} type="button">
        <span>{item.title}</span><small>{active ? "PRESS E" : item.subtitle}</small>
      </button>
    </Html>
  </group>;
}

function Player({ moveInput, onNearbyChange, nearbyId }) {
  const group = useRef(), moving = useRef(false), heading = useRef(0), lastNearby = useRef("");
  const velocity = useRef(new THREE.Vector3());
  useEffect(() => {
    const down = (e) => { if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD"].includes(e.code)) e.preventDefault(); };
    window.addEventListener("keydown", down, { passive:false });
    return () => window.removeEventListener("keydown", down);
  }, []);
  useFrame(({camera}, delta) => {
    if(!group.current) return;
    const x = moveInput.current.x, z = moveInput.current.y;
    moving.current = Math.abs(x)+Math.abs(z) > .08;
    if(moving.current) {
      const desired = Math.atan2(x, z);
      heading.current = THREE.MathUtils.lerp(heading.current, desired, 1 - Math.exp(-12*delta));
      const speed = 3.6;
      group.current.position.x += x * speed * delta;
      group.current.position.z += z * speed * delta;
      group.current.rotation.y = heading.current;
    }
    const r = Math.hypot(group.current.position.x, group.current.position.z);
    if(r > 12.1) { group.current.position.x *= 12.1/r; group.current.position.z *= 12.1/r; }
    const camOffset = new THREE.Vector3(-Math.sin(heading.current)*5.8, 4.4, -Math.cos(heading.current)*5.8);
    const target = group.current.position.clone().add(camOffset);
    camera.position.lerp(target, 1 - Math.exp(-4.5*delta));
    camera.lookAt(group.current.position.x, 1.1, group.current.position.z + .8);
    let nearest = null, dist = 999;
    for(const item of LOCATIONS) {
      const d = Math.hypot(group.current.position.x-item.position[0], group.current.position.z-item.position[2]);
      if(d < dist) { dist=d; nearest=item; }
    }
    const next = nearest && dist < 2.7 ? nearest.id : "";
    if(next !== lastNearby.current) { lastNearby.current=next; onNearbyChange(next || null); }
  });
  return <group ref={group} position={[0,0,1.5]}><Human groupRef={undefined} movingRef={moving}/></group>;
}

function Scene({ moveInput, onNearbyChange, onSelect, activeId }) {
  const playerRef = useRef();
  return <>
    <color attach="background" args={["#a9c2b5"]}/>
    <fog attach="fog" args={["#a9c2b5",18,34]}/>
    <ambientLight intensity={1.25}/>
    <hemisphereLight args={["#e5f0dc","#64745a",1.15]}/>
    <directionalLight position={[-7,12,6]} intensity={2.1} castShadow shadow-mapSize={[1024,1024]}/>
    <Ground/>
    <group position={[-5.8,0,-3.8]}>
      <mesh position-y={.72} castShadow><boxGeometry args={[2.5,1.45,2.1]}/><meshStandardMaterial color="#e0d1b5"/></mesh>
      <mesh position={[0,1.65,0]} rotation-y={Math.PI/4} castShadow><coneGeometry args={[1.85,.95,4]}/><meshStandardMaterial color="#a76e55"/></mesh>
      <mesh position={[0,.48,1.06]}><boxGeometry args={[.55,.9,.08]}/><meshStandardMaterial color="#594d43"/></mesh>
    </group>
    <group position={[-3.2,0,5.2]}>
      <mesh position-y={.7} castShadow><boxGeometry args={[2.6,1.4,1.9]}/><meshStandardMaterial color="#d8d0bb"/></mesh>
      <mesh position={[0,1.55,0]} rotation-y={Math.PI/4} castShadow><coneGeometry args={[1.9,.95,4]}/><meshStandardMaterial color="#688b91"/></mesh>
      <mesh position={[0,.75,1]}><boxGeometry args={[.75,.46,.08]}/><meshStandardMaterial color="#354c55"/></mesh>
    </group>
    <group position={[4.8,0,4.2]}>
      <mesh position-y={.85} castShadow><boxGeometry args={[2.9,1.7,2.3]}/><meshStandardMaterial color="#c6b99d"/></mesh>
      <mesh position={[0,1.8,0]} castShadow><boxGeometry args={[3.1,.16,2.5]}/><meshStandardMaterial color="#6c8067"/></mesh>
      <mesh position={[0,.9,1.18]}><boxGeometry args={[.85,.95,.08]}/><meshStandardMaterial color="#394f4a"/></mesh>
    </group>
    <group position={[6.2,0,-2.4]}>
      {[0,1,2].map((n)=><group key={n} position={[(n-1)*1.15,.75,0]}>
        <mesh castShadow><boxGeometry args={[.88,1.5,.18]}/><meshStandardMaterial color={["#d3a078","#8ba7a0","#b4a0c4"][n]}/></mesh>
        <mesh position-y={.08}><boxGeometry args={[.65,.95,.03]}/><meshStandardMaterial color="#34434a"/></mesh>
      </group>)}
    </group>
    <group position={[0,0,-7.1]}>
      <mesh position-y={.6} castShadow><cylinderGeometry args={[1.15,1.15,1.2,12]}/><meshStandardMaterial color="#d5c5a5"/></mesh>
      <mesh position-y={1.25}><torusGeometry args={[.8,.08,8,24]}/><meshStandardMaterial color="#c2a8d9" metalness={.35}/></mesh>
    </group>
    {LOCATIONS.map(item=><Landmark key={item.id} item={item} active={activeId===item.id} onSelect={onSelect}/>)}
    <Player moveInput={moveInput} onNearbyChange={onNearbyChange}/>
  </>;
}

export default function ExplorerWorld({ moveInput, onNearbyChange, onSelect, activeId }) {
  return <Canvas shadows camera={{ position:[0,5,8], fov:42 }} dpr={[1,1.5]} gl={{ antialias:true, powerPreference:"high-performance" }}>
    <Scene moveInput={moveInput} onNearbyChange={onNearbyChange} onSelect={onSelect} activeId={activeId}/>
  </Canvas>;
}

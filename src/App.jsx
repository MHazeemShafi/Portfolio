import { useCallback, useEffect, useRef, useState } from "react";
import ExplorerWorld, { LOCATIONS } from "./scenes/ExplorerWorld";
import { projects } from "./data/projects";
import { experienceNodes } from "./data/education";
import { skillsData } from "./data/skills";

const EMAIL = "stryker461@gmail.com";
const KEY_VECTORS = {
  KeyW: [0,-1], ArrowUp: [0,-1], KeyS: [0,1], ArrowDown: [0,1],
  KeyA: [-1,0], ArrowLeft: [-1,0], KeyD: [1,0], ArrowRight: [1,0],
};

function ContentPanel({ id, onClose }) {
  const location = LOCATIONS.find((item) => item.id === id);
  if (!location) return null;
  return <section className="explore-panel" role="dialog" aria-modal="true" aria-labelledby="panel-title">
    <button className="panel-close" onClick={onClose} aria-label="Close panel">×</button>
    <span className="panel-eyebrow">FIELD NOTES / {String(LOCATIONS.findIndex((x)=>x.id===id)+1).padStart(2,"0")}</span>
    <h2 id="panel-title">{location.title}</h2>
    {id === "about" && <div className="panel-about">
      <img src="/images/profile.jpg" alt="Hazeem Shafi" />
      <div><p>I'm Hazeem Shafi, a computer science student interested in building useful software across web development and machine learning.</p><p className="panel-muted">Currently studying Computer Science & Engineering at P.A. College of Engineering.</p></div>
    </div>}
    {id === "education" && <div className="panel-list">{experienceNodes.map((item)=><article className="panel-row" key={item.id}><span>{item.period}</span><div><h3>{item.institution}</h3><p>{item.program}</p><small>{item.status}</small></div></article>)}</div>}
    {id === "skills" && <><p className="panel-intro">A practical toolkit I use to build and experiment.</p><div className="skill-cloud">{skillsData.map((skill)=><span key={skill.name}>{skill.name}</span>)}</div></>}
    {id === "projects" && <div className="panel-projects">{projects.map((project)=><article className="project-row" key={project.slug}><div><span>{project.category}</span><h3>{project.name}</h3><p>{project.shortDesc}</p><small>{project.metaLine}</small></div><a href={project.repository} target="_blank" rel="noreferrer">Repository ↗</a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live ↗</a>}</article>)}</div>}
    {id === "contact" && <div className="contact-panel"><p>Have an idea, opportunity or something interesting to build?</p><a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL} ↗</a><div className="contact-socials"><a href="https://github.com/MHazeemShafi" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://in.linkedin.com/in/mohammed-hazeem-shafi-b06aa9386" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div>}
  </section>;
}

export default function App() {
  const moveInput = useRef({ x: 0, y: 0 });
  const pressed = useRef(new Set());
  const [nearby, setNearby] = useState(null);
  const [active, setActive] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);

  const refreshMovement = useCallback(() => {
    let x=0, y=0;
    for (const key of pressed.current) {
      const v=KEY_VECTORS[key]; if(v){x+=v[0];y+=v[1];}
    }
    const length=Math.hypot(x,y)||1;
    moveInput.current={x:x/length,y:y/length};
  }, []);

  useEffect(() => {
    const down=(event)=>{
      if (event.target instanceof HTMLElement && event.target.closest("button,a,input,textarea")) return;
      if (event.code==="KeyE" && nearby) { setActive(nearby); return; }
      if (event.code==="Escape") { setActive(null);setHelpOpen(false);return; }
      if (KEY_VECTORS[event.code]) { event.preventDefault();pressed.current.add(event.code);refreshMovement(); }
    };
    const up=(event)=>{ if(KEY_VECTORS[event.code]){pressed.current.delete(event.code);refreshMovement();} };
    const blur=()=>{pressed.current.clear();refreshMovement();};
    window.addEventListener("keydown",down);window.addEventListener("keyup",up);window.addEventListener("blur",blur);
    return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);window.removeEventListener("blur",blur);};
  },[nearby,refreshMovement]);

  const beginTouch=(direction)=>{pressed.current.add(direction);refreshMovement();};
  const endTouch=(direction)=>{pressed.current.delete(direction);refreshMovement();};

  return <div className="explorer-app">
    <div className="world-canvas" aria-label="Interactive 3D portfolio world"><ExplorerWorld moveInput={moveInput} onNearbyChange={setNearby} onSelect={setActive} activeId={nearby}/></div>
    <a className="explorer-skip" href="#accessible-portfolio">Skip the 3D world</a>
    <header className="explorer-header">
      <a className="explorer-brand" href="#" aria-label="Hazeem Shafi home">HS<span> / PORTFOLIO</span></a>
      <div className="header-actions"><span className="world-status"><i/> WORLD ONLINE</span><button onClick={()=>setHelpOpen(v=>!v)}>HOW TO EXPLORE</button></div>
    </header>
    <div className="world-intro"><span className="intro-overline">COMPUTER SCIENCE · SOFTWARE · MACHINE LEARNING</span><h1>Hazeem<br/><em>Shafi.</em></h1><p>A small world of things I've learned, built and explored.</p><span className="intro-nudge">MOVE TO EXPLORE <b>↓</b></span></div>
    <div className="world-coordinate">12° 30' N &nbsp; / &nbsp; 74° 59' E<br/>PERSONAL WORLD · 001</div>
    {nearby && !active && <button className="interact-prompt" onClick={()=>setActive(nearby)}><span>↗</span> Explore {LOCATIONS.find(x=>x.id===nearby)?.title} <kbd>E</kbd></button>}
    <div className="desktop-controls"><span>W A S D</span><small>MOVE</small><span className="control-divider">·</span><span>E</span><small>INTERACT</small><span className="control-divider">·</span><span>ESC</span><small>CLOSE</small></div>
    <div className="touch-controls" aria-label="Movement controls">
      <button className="touch-up" onPointerDown={()=>beginTouch("KeyW")} onPointerUp={()=>endTouch("KeyW")} onPointerLeave={()=>endTouch("KeyW")} aria-label="Move forward">↑</button>
      <button className="touch-left" onPointerDown={()=>beginTouch("KeyA")} onPointerUp={()=>endTouch("KeyA")} onPointerLeave={()=>endTouch("KeyA")} aria-label="Move left">←</button>
      <button className="touch-down" onPointerDown={()=>beginTouch("KeyS")} onPointerUp={()=>endTouch("KeyS")} onPointerLeave={()=>endTouch("KeyS")} aria-label="Move backward">↓</button>
      <button className="touch-right" onPointerDown={()=>beginTouch("KeyD")} onPointerUp={()=>endTouch("KeyD")} onPointerLeave={()=>endTouch("KeyD")} aria-label="Move right">→</button>
    </div>
    {nearby && <button className="touch-interact" onClick={()=>setActive(nearby)}>OPEN</button>}
    {helpOpen && <aside className="help-card"><button onClick={()=>setHelpOpen(false)} aria-label="Close help">×</button><b>Explore the island</b><p>Use WASD or the arrow keys to walk. On touchscreens, use the directional pad.</p><p>Walk towards a landmark and press <kbd>E</kbd> to discover what's there.</p></aside>}
    {active && <div className="panel-backdrop" onClick={()=>setActive(null)}><div onClick={e=>e.stopPropagation()}><ContentPanel id={active} onClose={()=>setActive(null)}/></div></div>}
    <nav className="location-rail" aria-label="Portfolio locations">{LOCATIONS.map((item)=><button key={item.id} className={nearby===item.id?"is-active":""} onClick={()=>setActive(item.id)}>{item.title}</button>)}</nav>
    <main id="accessible-portfolio" className="sr-portfolio">
      <h2>Portfolio contents</h2><p>Hazeem Shafi — Computer Science student at P.A. College of Engineering.</p>
      {LOCATIONS.map(item=><section key={item.id}><h3>{item.title}</h3><button onClick={()=>setActive(item.id)}>Open {item.title}</button></section>)}
    </main>
  </div>;
}

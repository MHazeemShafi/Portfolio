import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "./hooks/useLenis";
import { prefersReducedMotion } from "./utils/webgl";
import CinematicScene from "./scenes/CinematicScene";
import TargetCursor from "./components/ui/TargetCursor";
import Navbar from "./components/navigation/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Education from "./components/sections/Education";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useLenis();
  const mainRef = useRef(null);
  const journeyRef = useRef({ progress: 0 });
  const starActivityRef = useRef({ activity: 0 });
  const dragRef = useRef({ isDragging: false, deltaX: 0, deltaY: 0, velX: 0, velY: 0 });
  const [sceneReady, setSceneReady] = useState(() => prefersReducedMotion());
  const [uiStage, setUiStage] = useState(() => prefersReducedMotion() ? "ready" : "init");

  const handleSceneReady = useCallback(() => setSceneReady(true), []);

  useEffect(() => {
    if (sceneReady) return undefined;
    const safety = window.setTimeout(() => setSceneReady(true), 1200);
    return () => window.clearTimeout(safety);
  }, [sceneReady]);

  useEffect(() => {
    if (!sceneReady || uiStage === "ready") return undefined;
    const nameTimer = window.setTimeout(() => setUiStage((stage) => stage === "init" ? "name" : stage), 260);
    const readyTimer = window.setTimeout(() => setUiStage("ready"), 620);
    return () => {
      window.clearTimeout(nameTimer);
      window.clearTimeout(readyTimer);
    };
  }, [sceneReady, uiStage]);

  useEffect(() => {
    const element = mainRef.current;
    if (!element) return undefined;
    const journey = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });
    journey.to(journeyRef.current, { progress: 1, ease: "none", duration: 1 });
    const sync = () => ScrollTrigger.refresh();
    window.addEventListener("load", sync, { once: true });
    return () => {
      journey.scrollTrigger?.kill();
      journey.kill();
      window.removeEventListener("load", sync);
    };
  }, []);

  const shellClass = [
    "app-shell",
    uiStage === "name" || uiStage === "ready" ? "is-name-revealed" : "",
    uiStage === "ready" ? "is-ui-revealed" : "",
  ].filter(Boolean).join(" ");

  return (
    <div className={shellClass}>
      <TargetCursor />
      <CinematicScene journeyRef={journeyRef} onSceneReady={handleSceneReady} />
      <ScrollProgress />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" className="main-content" ref={mainRef}>
        <Hero dragRef={dragRef} starActivityRef={starActivityRef} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

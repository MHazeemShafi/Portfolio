import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "./hooks/useLenis";
import { prefersReducedMotion } from "./utils/webgl";
import SpaceScene from "./scenes/SpaceScene";
import TargetCursor from "./components/ui/TargetCursor";
import Navbar from "./components/navigation/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Education from "./components/sections/Education";
import Skills from "./components/sections/Skills";
import Contact from "./components/sections/Contact";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useLenis();
  const mainRef = useRef(null);
  const journeyRef = useRef({ progress: 0 });
  const starActivityRef = useRef({ activity: 0 });
  const dragRef = useRef({
    isDragging: false,
    deltaX: 0,
    deltaY: 0,
    velX: 0,
    velY: 0,
  });

  const [sceneReady, setSceneReady] = useState(() => prefersReducedMotion());
  const [uiStage, setUiStage] = useState(() =>
    prefersReducedMotion() ? "ready" : "init"
  );

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  // Safety fallback so UI never stays hidden even if WebGL initialization is delayed
  useEffect(() => {
    if (sceneReady) return undefined;
    const safety = setTimeout(() => setSceneReady(true), 600);
    return () => clearTimeout(safety);
  }, [sceneReady]);

  // Coordinate Stage 4 (name) & Stage 5 (navigation + interface) after scene emerges
  useEffect(() => {
    if (!sceneReady || uiStage === "ready") return undefined;

    const tName = setTimeout(() => {
      setUiStage((prev) => (prev === "init" ? "name" : prev));
    }, 360);

    const tReady = setTimeout(() => {
      setUiStage("ready");
    }, 640);

    return () => {
      clearTimeout(tName);
      clearTimeout(tReady);
    };
  }, [sceneReady, uiStage]);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        journeyRef.current.progress = self.progress;
      },
    });

    return () => trigger.kill();
  }, []);

  const shellClass = [
    "app-shell",
    uiStage === "name" || uiStage === "ready" ? "is-name-revealed" : "",
    uiStage === "ready" ? "is-ui-revealed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={shellClass}>
      <TargetCursor />
      <SpaceScene
        journeyRef={journeyRef}
        dragRef={dragRef}
        starActivityRef={starActivityRef}
        onSceneReady={handleSceneReady}
      />
      <ScrollProgress />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="main-content" ref={mainRef}>
        <Hero dragRef={dragRef} starActivityRef={starActivityRef} />
        <About />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

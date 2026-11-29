import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "./hooks/useLenis";
import SpaceScene from "./scenes/SpaceScene";
import SpacePreloader from "./components/ui/SpacePreloader";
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
  const [sceneReady, setSceneReady] = useState(false);
  const journeyRef = useRef({ progress: 0 });
  const dragRef = useRef({
    isDragging: false,
    deltaX: 0,
    deltaY: 0,
    velX: 0,
    velY: 0,
  });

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

  return (
    <div className="app-shell">
      <SpacePreloader sceneReady={sceneReady} />
      <TargetCursor />
      <SpaceScene
        journeyRef={journeyRef}
        dragRef={dragRef}
        onSceneReady={() => setSceneReady(true)}
      />
      <ScrollProgress />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="main-content" ref={mainRef}>
        <Hero dragRef={dragRef} />
        <About />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

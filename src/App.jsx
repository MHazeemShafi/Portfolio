import { useRef } from "react";
import { useLenis } from "./hooks/useLenis";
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

export default function App() {
  useLenis();
  const transitionRef = useRef({ progress: 0 });
  const dragRef = useRef({
    isDragging: false,
    deltaX: 0,
    deltaY: 0,
    velX: 0,
    velY: 0,
  });

  return (
    <div className="app-shell">
      <TargetCursor />
      <SpaceScene transitionRef={transitionRef} dragRef={dragRef} />
      <ScrollProgress />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="main-content">
        <Hero transitionRef={transitionRef} dragRef={dragRef} />
        <About />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

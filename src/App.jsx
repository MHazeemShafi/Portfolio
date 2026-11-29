import { useLenis } from "./hooks/useLenis";
import SpaceScene from "./scenes/SpaceScene";
import Navbar from "./components/navigation/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Education from "./components/sections/Education";
import Skills from "./components/sections/Skills";
import Contact from "./components/sections/Contact";

export default function App() {
  useLenis();

  return (
    <div className="app-shell">
      <SpaceScene />
      <ScrollProgress />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="main-content">
        <Hero />
        <About />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

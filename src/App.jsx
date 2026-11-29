import { useLenis } from "./hooks/useLenis";
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import Footer from "./components/layout/Footer";
import Ticker from "./components/layout/Ticker";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Achievements from "./components/sections/Achievements";
import Certificates from "./components/sections/Certificates";
import Contact from "./components/sections/Contact";

export default function App() {
  useLenis();

  return (
    <div className="app-shell">
      <ScrollProgress />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Ticker />
        <Projects />
        <About />
        <Skills />
        <Achievements />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

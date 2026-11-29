import { useLenis } from "./hooks/useLenis";
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import Footer from "./components/layout/Footer";
import Ticker from "./components/layout/Ticker";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Capabilities from "./components/sections/Capabilities";
import Process from "./components/sections/Process";
import Recognition from "./components/sections/Recognition";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";

export default function App() {
  useLenis();

  return (
    <div className="app-shell">
      <ScrollProgress />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Ticker />
        <About />
        <Projects />
        <Capabilities />
        <Process />
        <Recognition />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

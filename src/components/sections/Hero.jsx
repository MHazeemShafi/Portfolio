import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import EarthScene from "../../scenes/EarthScene";
import { prefersReducedMotion } from "../../utils/webgl";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (!reduced) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-badge", { y: 14, opacity: 0, duration: 0.65 })
          .from(".hero-title", { y: 36, opacity: 0, duration: 0.9 }, "-=0.35")
          .from(".hero-role", { y: 16, opacity: 0, duration: 0.7 }, "-=0.5")
          .from(".hero-intro", { y: 16, opacity: 0, duration: 0.7 }, "-=0.45")
          .from(".hero-scroll-indicator", { opacity: 0, duration: 0.6 }, "-=0.3");
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero" ref={sectionRef} aria-label="Introduction">
      {/* Realistic 3D Earth emerging from lower viewport */}
      <EarthScene scrollProgressRef={scrollProgressRef} />

      <div className="container hero-content">
        <span className="hero-badge">PERSONAL PORTFOLIO</span>

        <h1 className="hero-title">Hazeem Shafi</h1>

        <p className="hero-role">
          Computer Science Engineering Student | Software Developer
        </p>

        <p className="hero-intro">
          A Computer Science Engineering student exploring artificial intelligence,
          machine learning and full-stack development through practical software
          projects.
        </p>
      </div>

      <a
        href="#about"
        className="hero-scroll-indicator"
        aria-label="Scroll to About section"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="hero-scroll-text">SCROLL</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../utils/webgl";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ transitionRef }) {
  const sectionRef = useRef(null);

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

      // Scrubbed Earth-to-About transition spanning Hero -> About
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => {
          const about = document.getElementById("about");
          return about ? `+=${sectionRef.current.offsetHeight + about.offsetHeight * 0.35}` : "bottom top";
        },
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (transitionRef?.current) {
            transitionRef.current.progress = self.progress;
          }
        },
      });

      if (!reduced) {
        gsap.to(".hero-content", {
          y: -48,
          opacity: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [transitionRef]);

  return (
    <section id="hero" className="hero" ref={sectionRef} aria-label="Introduction">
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
        className="hero-scroll-indicator cursor-target"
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

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../utils/webgl";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ transitionRef, dragRef }) {
  const sectionRef = useRef(null);
  const lastPointerRef = useRef({ x: 0, y: 0 });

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

      // Scroll-past Earth timeline: Earth moves upwards and exits the viewport as user scrolls past Hero
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (transitionRef?.current) {
            transitionRef.current.progress = self.progress;
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [transitionRef]);

  // Allow mouse/touch horizontal drag on Hero to rotate Earth without blocking vertical scroll
  const onPointerDown = (e) => {
    if (!dragRef?.current) return;
    if (e.target.closest("a, button")) return;
    dragRef.current.isDragging = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerMove = (e) => {
    if (!dragRef?.current?.isDragging) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    dragRef.current.deltaY = dx * 0.0055;
    dragRef.current.deltaX = dy * 0.003;
    dragRef.current.velY = dx * 0.0045;
    dragRef.current.velX = dy * 0.002;
  };

  const onPointerUp = () => {
    if (dragRef?.current) {
      dragRef.current.isDragging = false;
    }
  };

  return (
    <section
      id="hero"
      className="hero"
      ref={sectionRef}
      aria-label="Introduction"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerUp}
    >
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

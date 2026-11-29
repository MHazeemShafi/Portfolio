import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "../../utils/webgl";

export default function Hero({ dragRef }) {
  const sectionRef = useRef(null);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-title", { y: 32, opacity: 0, duration: 0.9 })
        .from(".hero-scroll-indicator", { opacity: 0, duration: 0.6 }, "-=0.35");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
        <h1 className="hero-title">Hazeem Shafi</h1>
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

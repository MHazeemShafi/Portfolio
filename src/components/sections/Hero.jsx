import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../utils/webgl";

export default function Hero({ dragRef, starActivityRef }) {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  // Starfield-connected shimmer: driven by starfield parallax activity and
  // restrained ambient starlight modulation — never tracks or chases the cursor.
  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) return;

    let rafId;
    let currentGlow = 0;

    function tick(ts) {
      rafId = requestAnimationFrame(tick);
      const t = ts * 0.001;

      const el = titleRef.current;
      if (!el) return;

      const ambientWave =
        (Math.sin(t * 0.35) * 0.5 + Math.sin(t * 0.61 + 1.4) * 0.5 + 1) * 0.5;
      const starActivity = starActivityRef?.current?.activity ?? 0;

      const target = ambientWave * 0.35 + starActivity * 0.65;
      currentGlow += (target - currentGlow) * 0.045;

      const spread = 4 + currentGlow * 14;
      const opacity = 0.06 + currentGlow * 0.22;
      el.style.textShadow = `0 0 ${spread.toFixed(1)}px rgba(212, 228, 255, ${opacity.toFixed(3)}), 0 1px 12px rgba(0, 0, 0, 0.45)`;
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [starActivityRef]);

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
        <span className="hero-kicker">A COMPUTER SCIENCE JOURNEY</span>
        <h1 className="hero-title" ref={titleRef}>Hazeem Shafi</h1>
        <p className="hero-intro">Computer science student exploring software development, the web and machine learning.</p>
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

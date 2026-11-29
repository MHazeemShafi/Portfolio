import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "../../utils/webgl";

export default function Hero({ dragRef }) {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const pointerRef = useRef({ nx: 0, ny: 0 }); // normalized -1..1

  // GSAP entrance animation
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

  // Starfield-reactive shimmer: driven by time (mimicking twinkling stars) and
  // the pointer's PROXIMITY to the name (not following the cursor directly).
  // The name never moves — only its text-shadow subtly brightens/dims.
  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) return;

    let rafId;
    let t = 0;
    let currentGlow = 0;

    const onPointer = (e) => {
      pointerRef.current.nx = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.ny = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onTouch = (e) => {
      if (e.touches?.[0]) {
        pointerRef.current.nx = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        pointerRef.current.ny = (e.touches[0].clientY / window.innerHeight) * 2 - 1;
      }
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });

    function tick(ts) {
      rafId = requestAnimationFrame(tick);
      t = ts * 0.001;

      const el = titleRef.current;
      if (!el) return;

      // Twinkling base: several overlapping sin waves at different frequencies
      // mimics nearby stars passing and brightening the name from behind
      const starwave =
        Math.sin(t * 0.41) * 0.35 +
        Math.sin(t * 0.73 + 1.2) * 0.25 +
        Math.sin(t * 1.17 + 2.4) * 0.18 +
        Math.sin(t * 0.19 + 0.8) * 0.22;
      // Normalize 0..1
      const base = (starwave + 1) * 0.5;

      // Proximity factor: how close is the pointer to the name's screen region?
      // Name sits roughly at horizontal center, upper quarter of viewport.
      // Pointer at nx=0, ny=-0.4 (top quarter) is "near" the name.
      const dist = Math.sqrt(
        pointerRef.current.nx ** 2 + (pointerRef.current.ny + 0.4) ** 2
      );
      // proximity: 1 when cursor is right on the name, 0 when far away
      const proximity = Math.max(0, 1 - dist / 1.1);

      const target = base * 0.55 + proximity * 0.45;
      currentGlow += (target - currentGlow) * 0.04; // smooth lerp

      // Map 0..1 → subtle text-shadow variation
      const spread = 4 + currentGlow * 18;
      const opacity = 0.08 + currentGlow * 0.28;
      el.style.textShadow = `0 0 ${spread.toFixed(1)}px rgba(100,160,255,${opacity.toFixed(3)}),
        0 1px 12px rgba(0,0,0,0.45)`;
    }

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
    };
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
        <h1 className="hero-title" ref={titleRef}>Hazeem Shafi</h1>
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

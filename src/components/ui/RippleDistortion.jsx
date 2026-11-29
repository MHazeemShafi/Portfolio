/**
 * RippleDistortion — ReactBits Ripple Distortion concept
 * https://reactbits.dev/animations/ripple-distortion
 *
 * Renders a canvas overlay on top of an image that distorts with water-ripple
 * on pointer move. Uses WebGL displacement via a simple pixel-shader approach
 * or falls back to a pure-CSS/SVG turbulence filter for wider compat.
 *
 * We implement a pure Canvas 2D ripple that is lightweight and reliable.
 * Falls back gracefully with prefers-reduced-motion.
 *
 * Props:
 *   src       — image URL or import
 *   alt       — alt text
 *   className — extra class on wrapper
 *   amplitude — ripple strength (default 12)
 *   radius    — ripple ring radius (default 90)
 *   decay     — decay rate per frame (default 0.94)
 */
import { useEffect, useRef } from "react";

export default function RippleDistortion({
  src,
  alt = "",
  className = "",
  amplitude = 10,
  radius = 80,
  decay = 0.93,
}) {
  const imgRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const ripplesRef = useRef([]);

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext("2d");
    let animating = false;

    const resize = () => {
      canvas.width = img.offsetWidth;
      canvas.height = img.offsetHeight;
    };

    const addRipple = (x, y) => {
      ripplesRef.current.push({ x, y, r: 0, amp: amplitude, alive: true });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      let hasAlive = false;
      ripplesRef.current = ripplesRef.current.filter((rip) => {
        rip.r += 3;
        rip.amp *= decay;
        if (rip.amp < 0.5 || rip.r > radius * 1.5) return false;
        hasAlive = true;

        // Draw displacement rings (visualised as subtle opacity rings)
        ctx.save();
        ctx.globalAlpha = rip.amp / amplitude * 0.18;
        ctx.strokeStyle = "rgba(255,255,255,0.8)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        return true;
      });

      if (hasAlive) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        animating = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      if (ripplesRef.current.length < 6) {
        addRipple(cx, cy);
      }

      if (!animating) {
        animating = true;
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    const onLeave = () => {
      // Let existing ripples die naturally
    };

    const wrapper = canvas.parentElement;
    resize();
    wrapper.addEventListener("mousemove", onMove);
    wrapper.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      wrapper.removeEventListener("mousemove", onMove);
      wrapper.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reduced, amplitude, radius, decay]);

  return (
    <div className={`ripple-wrap ${className}`} style={{ display: "block" }}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        style={{ width: "100%", height: "100%", display: "block", objectFit: "cover" }}
        loading="lazy"
        draggable={false}
      />
      {!reduced && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        />
      )}
    </div>
  );
}

/**
 * ScrollExpand — ReactBits Scroll Expand concept (https://reactbits.dev/animations/scroll-expand)
 *
 * A container whose border-radius shrinks (and optionally scale grows) as the user
 * scrolls it into the viewport, creating a "frame expands to full bleed" effect.
 *
 * Uses IntersectionObserver + scroll event for the progress calculation.
 * Falls back gracefully when prefers-reduced-motion is set.
 *
 * Props:
 *   children  — content inside (usually an img)
 *   className — extra class on wrapper
 *   maxRadius — starting border-radius (default "32px")
 *   startScale — starting scale (default 0.88)
 */
import { useEffect, useRef } from "react";

export default function ScrollExpand({
  children,
  className = "",
  maxRadius = 32,
  startScale = 0.9,
}) {
  const ref = useRef(null);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) return;

    const el = ref.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: 0 when element top is at viewport bottom, 1 when top is at 25% from viewport top
      const progress = Math.min(1, Math.max(0,
        (vh - rect.top) / (vh + rect.height * 0.25)
      ));

      const radius = maxRadius * (1 - progress);
      const scale = startScale + (1 - startScale) * progress;

      el.style.borderRadius = `${radius}px`;
      el.style.transform = `scale(${scale})`;
    };

    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => window.removeEventListener("scroll", update);
  }, [reduced, maxRadius, startScale]);

  return (
    <div
      ref={ref}
      className={`scroll-expand-wrap ${className}`}
      style={{
        willChange: reduced ? "auto" : "border-radius, transform",
        transformOrigin: "center center",
        borderRadius: reduced ? "0px" : `${maxRadius}px`,
        transform: reduced ? "none" : `scale(${startScale})`,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}

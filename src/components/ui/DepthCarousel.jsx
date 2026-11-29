/**
 * DepthCarousel — Bespoke implementation of the ReactBits Depth Carousel concept.
 * Source reference: https://reactbits.dev/components/depth-carousel
 *
 * Renders items in a 3D depth rail.
 * Supports: keyboard nav, touch swipe, reduced motion, accessible labels.
 *
 * Props:
 *   items — array of { id, renderCard: (isActive) => ReactNode, label: string }
 *   instanceId — unique string for aria (e.g. "projects" | "certs")
 *   height — CSS height of the stage (default "420px")
 *   className — extra class on wrapper
 */
import { useState, useCallback, useEffect, useRef, useId } from "react";

const SIDE_SCALE  = 0.76;
const SIDE_TRANS  = 65;    // % of container width to side
const SIDE_ROT    = -18;   // degrees Y rotation for side items
const SIDE_BLUR   = 1.5;   // px blur on non-active
const SIDE_OPACITY = 0.55;

function getItemStyle(offset, reduced) {
  if (offset === 0) {
    return {
      transform: "translateX(0) translateZ(0) scale(1) rotateY(0deg)",
      opacity: 1,
      filter: "none",
      zIndex: 10,
      pointerEvents: "auto",
    };
  }
  const dir = offset > 0 ? 1 : -1;
  const abs = Math.abs(offset);
  const scale = Math.pow(SIDE_SCALE, abs);
  const tx = dir * SIDE_TRANS * (1 + (abs - 1) * 0.5);
  const rot = dir * SIDE_ROT;
  const opacity = abs === 1 ? SIDE_OPACITY : SIDE_OPACITY * 0.5;
  const blur = abs * SIDE_BLUR;

  return {
    transform: reduced
      ? `translateX(${tx}%)`
      : `translateX(${tx}%) translateZ(${-abs * 60}px) scale(${scale}) rotateY(${rot}deg)`,
    opacity,
    filter: `blur(${blur}px)`,
    zIndex: 10 - abs,
    pointerEvents: abs > 2 ? "none" : "auto",
  };
}

export default function DepthCarousel({
  items = [],
  instanceId = "carousel",
  height = "420px",
  className = "",
}) {
  const [active, setActive] = useState(0);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const id = useId();
  const uid = `${instanceId}-${id}`;
  const startX = useRef(null);

  const prev = useCallback(() =>
    setActive((a) => (a - 1 + items.length) % items.length), [items.length]);
  const next = useCallback(() =>
    setActive((a) => (a + 1) % items.length), [items.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  if (items.length === 0) return null;

  return (
    <div
      className={`depth-carousel ${className}`}
      role="region"
      aria-label={`${instanceId} carousel`}
      aria-roledescription="carousel"
    >
      {/* Stage */}
      <div
        className="depth-carousel-track"
        style={{ height }}
        onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (startX.current === null) return;
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
          startX.current = null;
        }}
      >
        {items.map((item, i) => {
          const offset = i - active;
          // Show up to ±2 from active, hide the rest
          if (Math.abs(offset) > 2) return null;
          const style = getItemStyle(offset, reduced);
          const isActive = offset === 0;
          return (
            <div
              key={item.id}
              className={`depth-carousel-item${isActive ? " is-active" : ""}`}
              style={{ ...style, width: "clamp(260px, 60%, 680px)" }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}: ${item.label}`}
              aria-hidden={!isActive}
              onClick={() => { if (!isActive) setActive(i); }}
            >
              {item.renderCard(isActive)}
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="depth-carousel-controls">
        <span className="depth-carousel-counter" aria-live="polite" aria-atomic="true">
          {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <div className="depth-carousel-btns" role="group" aria-label="Carousel controls">
          <button
            type="button"
            className="btn-icon"
            onClick={prev}
            aria-label="Previous"
            aria-controls={uid}
          >
            ←
          </button>
          <button
            type="button"
            className="btn-icon"
            onClick={next}
            aria-label="Next"
            aria-controls={uid}
          >
            →
          </button>
        </div>
      </div>

      {/* Active item metadata slot */}
      <div id={uid} className="depth-carousel-meta" aria-live="polite">
        {items[active]?.renderMeta?.()}
      </div>
    </div>
  );
}

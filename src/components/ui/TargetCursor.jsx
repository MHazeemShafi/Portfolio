/**
 * TargetCursor — Adapted from React Bits Target Cursor
 * Reference: https://reactbits.dev/animations/target-cursor
 *
 * Uses GSAP for smooth pointer tracking, subtle idle reticle rotation, and
 * corner-bracket snapping around interactive `.cursor-target` elements.
 * Automatically disables on touch devices and when prefers-reduced-motion is set.
 */
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "../../utils/webgl";

export default function TargetCursor({
  targetSelector = ".cursor-target",
  spinDuration = 4,
}) {
  const cursorRef = useRef(null);
  const cornersRef = useRef([]);
  const activeTargetRef = useRef(null);
  const spinTweenRef = useRef(null);

  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    return !coarse && !prefersReducedMotion();
  });

  useEffect(() => {
    if (!enabled) return;
    const cursor = cursorRef.current;
    if (!cursor) return;

    const corners = cornersRef.current.filter(Boolean);
    const setX = gsap.quickTo(cursor, "x", { duration: 0.14, ease: "power3.out" });
    const setY = gsap.quickTo(cursor, "y", { duration: 0.14, ease: "power3.out" });

    gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 });

    spinTweenRef.current = gsap.to(cursor, {
      rotation: 360,
      duration: spinDuration,
      repeat: -1,
      ease: "none",
    });

    const resetCorners = () => {
      const rest = [
        { x: -11, y: -11 },
        { x: 11, y: -11 },
        { x: 11, y: 11 },
        { x: -11, y: 11 },
      ];
      corners.forEach((corner, i) => {
        gsap.to(corner, {
          x: rest[i].x,
          y: rest[i].y,
          duration: 0.24,
          ease: "power3.out",
        });
      });
    };

    const snapToTarget = (el) => {
      const rect = el.getBoundingClientRect();
      const pad = 6;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const hw = rect.width / 2 + pad;
      const hh = rect.height / 2 + pad;

      spinTweenRef.current?.pause();
      gsap.to(cursor, { rotation: 0, duration: 0.2, ease: "power2.out" });
      setX(cx);
      setY(cy);

      const offsets = [
        { x: -hw, y: -hh },
        { x: hw, y: -hh },
        { x: hw, y: hh },
        { x: -hw, y: hh },
      ];
      corners.forEach((corner, i) => {
        gsap.to(corner, {
          x: offsets[i].x,
          y: offsets[i].y,
          duration: 0.22,
          ease: "power3.out",
        });
      });
    };

    const onPointerMove = (e) => {
      gsap.to(cursor, { opacity: 1, duration: 0.2, overwrite: "auto" });
      if (activeTargetRef.current) {
        snapToTarget(activeTargetRef.current);
      } else {
        setX(e.clientX);
        setY(e.clientY);
      }
    };

    const onPointerOver = (e) => {
      const target = e.target?.closest?.(targetSelector);
      if (target) {
        activeTargetRef.current = target;
        cursor.classList.add("is-locked");
        snapToTarget(target);
      }
    };

    const onPointerOut = (e) => {
      if (!activeTargetRef.current) return;
      const related = e.relatedTarget?.closest?.(targetSelector);
      if (related !== activeTargetRef.current) {
        activeTargetRef.current = null;
        cursor.classList.remove("is-locked");
        resetCorners();
        spinTweenRef.current?.play();
      }
    };

    const onPointerLeaveWindow = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.2 });
    };

    resetCorners();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    document.addEventListener("mouseleave", onPointerLeaveWindow);

    return () => {
      spinTweenRef.current?.kill();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("mouseleave", onPointerLeaveWindow);
    };
  }, [enabled, targetSelector, spinDuration]);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} className="target-cursor" aria-hidden="true">
      <span className="target-cursor-dot" />
      <span ref={(el) => (cornersRef.current[0] = el)} className="target-cursor-corner tl" />
      <span ref={(el) => (cornersRef.current[1] = el)} className="target-cursor-corner tr" />
      <span ref={(el) => (cornersRef.current[2] = el)} className="target-cursor-corner br" />
      <span ref={(el) => (cornersRef.current[3] = el)} className="target-cursor-corner bl" />
    </div>
  );
}

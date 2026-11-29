import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../../utils/webgl";

export default function SpacePreloader({ sceneReady = false }) {
  const [progress, setProgress] = useState(12);
  const [launching, setLaunching] = useState(false);
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);
  const canvasRef = useRef(null);
  const readyStateRef = useRef({ fonts: false, windowLoad: false, scene: false });
  const launchingRef = useRef(false);

  useEffect(() => {
    readyStateRef.current.scene = sceneReady;
  }, [sceneReady]);

  // Track real document/font/scene readiness with safe timeout fallback
  useEffect(() => {
    let cancelled = false;
    const reduced = prefersReducedMotion();

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) readyStateRef.current.fonts = true;
      });
    } else {
      readyStateRef.current.fonts = true;
    }

    if (document.readyState === "complete") {
      readyStateRef.current.windowLoad = true;
    } else {
      const onLoad = () => {
        readyStateRef.current.windowLoad = true;
      };
      window.addEventListener("load", onLoad, { once: true });
    }

    // Hard safety cap so preloader can never get stuck permanently
    const safetyTimer = setTimeout(() => {
      readyStateRef.current.fonts = true;
      readyStateRef.current.windowLoad = true;
      readyStateRef.current.scene = true;
    }, 3200);

    let current = 12;
    let rafId = 0;

    const tick = () => {
      if (cancelled) return;
      const st = readyStateRef.current;

      // Compute real target ceiling from actual readiness milestones
      let target = 35;
      if (st.fonts) target += 25;
      if (st.windowLoad) target += 20;
      if (st.scene) target += 20;

      // Smoothly ease toward target without jumping prematurely to 100%
      const step = Math.max(0.45, (target - current) * 0.085);
      current = Math.min(target, current + step);
      const rounded = Math.round(current);
      setProgress(rounded);

      if (target >= 100 && rounded >= 100) {
        if (!launchingRef.current) {
          launchingRef.current = true;
          if (reduced) {
            setFading(true);
            setTimeout(() => !cancelled && setDone(true), 280);
          } else {
            setLaunching(true);
            setTimeout(() => !cancelled && setFading(true), 620);
            setTimeout(() => !cancelled && setDone(true), 1080);
          }
        }
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      clearTimeout(safetyTimer);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Multi-layered cosmic starfield + dissipating smoke particles on preloader canvas
  useEffect(() => {
    if (done) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize, { passive: true });

    const starCount = width < 768 ? 110 : 210;
    const stars = Array.from({ length: starCount }, (_, i) => {
      const layer = i % 3; // 0: distant, 1: mid, 2: foreground
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: layer === 0 ? 0.6 : layer === 1 ? 1.15 : 1.85,
        speed: layer === 0 ? 0.14 : layer === 1 ? 0.35 : 0.72,
        alpha: 0.32 + Math.random() * 0.68,
        tint: i % 7 === 0 ? "#8eb8ff" : i % 11 === 0 ? "#ffd9b3" : "#f4f6fb",
      };
    });

    const smoke = [];
    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const speedBoost = launchingRef.current ? 4.2 : 1.0;

      for (const s of stars) {
        if (!reduced) {
          s.y += s.speed * speedBoost;
          if (s.y > height + 4) {
            s.y = -4;
            s.x = Math.random() * width;
          }
        }
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft dissipating rocket exhaust smoke puffs
      if (!reduced) {
        const rocketX = width * 0.77;
        const rocketBaseY = launchingRef.current ? height * 0.36 : height * 0.56;
        if (Math.random() > 0.35) {
          smoke.push({
            x: rocketX + (Math.random() - 0.5) * 14,
            y: rocketBaseY + 62,
            vx: (Math.random() - 0.5) * 0.45,
            vy: 1.6 + Math.random() * 1.4,
            r: 5 + Math.random() * 7,
            alpha: 0.26,
          });
        }
        for (let i = smoke.length - 1; i >= 0; i--) {
          const p = smoke[i];
          p.x += p.vx;
          p.y += p.vy;
          p.r += 0.28;
          p.alpha -= 0.0055;
          if (p.alpha <= 0) {
            smoke.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = "#cbd5e1";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      className={`space-preloader${fading ? " is-fading" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio: ${progress}%`}
    >
      <canvas ref={canvasRef} className="preloader-stars" aria-hidden="true" />
      <div className="preloader-noise" aria-hidden="true" />

      {/* Sleek metallic 3D-styled upward rocket at ~77% viewport width */}
      <div className={`preloader-rocket-wrap${launching ? " is-launching" : ""}`} aria-hidden="true">
        <svg
          className="preloader-rocket-svg"
          viewBox="0 0 80 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="hullGrad" x1="22" y1="20" x2="58" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="48%" stopColor="#dce3ee" />
              <stop offset="100%" stopColor="#8b99b0" />
            </linearGradient>
            <linearGradient id="noseGrad" x1="30" y1="4" x2="50" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
            <linearGradient id="finGrad" x1="10" y1="95" x2="32" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="flameOuter" x1="40" y1="128" x2="40" y2="176" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fff7cc" />
              <stop offset="35%" stopColor="#fbbf24" />
              <stop offset="75%" stopColor="#f97316" />
              <stop offset="100%" stopColor="rgba(234, 88, 12, 0)" />
            </linearGradient>
          </defs>

          {/* Exhaust flame */}
          <path
            className="preloader-rocket-flame"
            d="M32 128 C32 146, 36 168, 40 176 C44 168, 48 146, 48 128 Z"
            fill="url(#flameOuter)"
          />
          <ellipse className="preloader-rocket-core" cx="40" cy="134" rx="4.5" ry="12" fill="#fffbeb" />

          {/* Left & Right aerodynamic fins */}
          <path d="M26 94 L12 122 L27 118 Z" fill="url(#finGrad)" />
          <path d="M54 94 L68 122 L53 118 Z" fill="url(#finGrad)" />

          {/* Engine nozzle */}
          <path d="M33 120 L47 120 L49 129 L31 129 Z" fill="#334155" />

          {/* Main metallic fuselage */}
          <path
            d="M40 6 C50 22, 55 44, 55 72 L53 120 L27 120 L25 72 C25 44, 30 22, 40 6 Z"
            fill="url(#hullGrad)"
          />
          {/* Nosecone specular highlight */}
          <path
            d="M40 6 C46 18, 49 30, 50 42 L30 42 C31 30, 34 18, 40 6 Z"
            fill="url(#noseGrad)"
            opacity="0.7"
          />
          {/* Vertical fuselage seam & porthole */}
          <line x1="40" y1="42" x2="40" y2="118" stroke="#94a3b8" strokeWidth="0.7" opacity="0.55" />
          <circle cx="40" cy="64" r="5.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="38.5" cy="62.5" r="1.6" fill="#7eb6ff" opacity="0.85" />
        </svg>
      </div>

      {/* Centered owner name + minimalist progress bar near lower third */}
      <div className="preloader-hud">
        <p className="preloader-title">Hazeem Shafi</p>
        <div className="preloader-bar-track" aria-hidden="true">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="preloader-meta">
          <span>LIFTOFF</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
}

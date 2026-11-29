import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experienceNodes } from "../../data/education";
import { prefersReducedMotion } from "../../utils/webgl";

gsap.registerPlugin(ScrollTrigger);

// Ambient background star coordinates for the constellation map
const CONSTELLATION_STARS = [
  { x: 10, y: 22, r: 1.5 },
  { x: 18, y: 62, r: 1.2 },
  { x: 46, y: 24, r: 1.8 },
  { x: 52, y: 50, r: 2.0 },
  { x: 58, y: 78, r: 1.3 },
  { x: 84, y: 28, r: 1.6 },
  { x: 90, y: 52, r: 1.2 },
];

export default function Education() {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(experienceNodes[0].id);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".constellation-node-card", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: ".constellation-map", start: "top 82%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [first, second] = experienceNodes;

  return (
    <section id="experience" className="section" ref={sectionRef} aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">03 / CONSTELLATION LOG</span>
            <h2 className="section-heading" id="experience-heading">
              Experience &amp; Education
            </h2>
          </div>
          <p className="section-caption">
            Academic trajectory mapped across connected celestial nodes.
          </p>
        </div>

        <div className="constellation-map">
          {/* Thin constellation connecting lines & ambient star points */}
          <svg
            className="constellation-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Ambient constellation network */}
            <line x1="10" y1="22" x2={first.x} y2={first.y} className="constellation-line constellation-line--faint" />
            <line x1={first.x} y1={first.y} x2="52" y2="50" className="constellation-line" />
            <line x1="52" y1="50" x2={second.x} y2={second.y} className="constellation-line" />
            <line x1="46" y1="24" x2="52" y2="50" className="constellation-line constellation-line--faint" />
            <line x1={second.x} y1={second.y} x2="90" y2="52" className="constellation-line constellation-line--faint" />
            <line x1="52" y1="50" x2="84" y2="28" className="constellation-line constellation-line--faint" />

            {CONSTELLATION_STARS.map((s, idx) => (
              <circle
                key={idx}
                cx={s.x}
                cy={s.y}
                r={s.r * 0.25}
                className="constellation-ambient-star"
              />
            ))}
          </svg>

          {/* Interactive Star Nodes */}
          {experienceNodes.map((node) => {
            const isActive = activeId === node.id;
            return (
              <div
                key={node.id}
                className={`constellation-node-card cursor-target${isActive ? " is-active" : ""}`}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                tabIndex={0}
                role="article"
                aria-label={`${node.institution}, ${node.program}, ${node.period}`}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
              >
                <span className="constellation-star-point" aria-hidden="true" />
                <div className="constellation-node-content">
                  <span className="constellation-node-meta">
                    {node.index} · {node.period}
                  </span>
                  <h3 className="constellation-node-title">{node.institution}</h3>
                  <p className="constellation-node-program">{node.program}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.7 })
        .from(".hero-name .line", { y: 50, opacity: 0, duration: 0.9, stagger: 0.1 }, "-=0.4")
        .from(".hero-bio", { y: 20, opacity: 0, duration: 0.7 }, "-=0.5")
        .from(".hero-actions .btn", { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.4")
        .from(".hero-spec-card", { y: 20, opacity: 0, duration: 0.7 }, "-=0.6");
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero" ref={ref} aria-label="Introduction">
      <div className="container hero-inner">
        {/* Eyebrow */}
        <div className="hero-eyebrow">
          <span className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            CSE Student · P.A. College of Engineering
          </span>
          <span className="hero-status" style={{ color: "var(--text-tertiary)" }}>
            Mangalore, India
          </span>
        </div>

        {/* Two-column layout: name + spec card */}
        <div className="hero-layout">
          <div className="hero-left">
            {/* Large editorial name */}
            <h1 className="hero-name" aria-label="Hazeem Shafi">
              <span className="line">Hazeem</span>
              <span className="line"><em>Shafi.</em></span>
            </h1>

            {/* Bio + actions */}
            <div className="hero-desc">
              <p className="hero-bio">
                Computer Science Engineering student building practical software — from
                full-stack web platforms and AI-powered tools to computer-vision desktop
                applications.
              </p>
              <div className="hero-actions" role="group" aria-label="Primary actions">
                <a className="btn btn-blue" href="#work">
                  View Projects →
                </a>
                <a className="btn btn-outline" href="#contact">
                  Get in Touch
                </a>
              </div>
            </div>
          </div>

          {/* Profile spec card */}
          <aside className="hero-right" aria-label="Profile details">
            <div className="hero-spec-card">
              <div className="hero-spec-head">
                <span>Profile</span>
                <span>2026 – 2029</span>
              </div>
              <dl className="hero-spec-list">
                {[
                  { label: "DEGREE", value: "B.E. Computer Science" },
                  { label: "YEAR",   value: "2nd Year Undergraduate" },
                  { label: "FOCUS",  value: "AI/ML · Full-Stack" },
                  {
                    label: "GITHUB",
                    value: <a href="https://github.com/MHazeemshafi" target="_blank" rel="noreferrer">MHazeemShafi ↗</a>,
                  },
                  {
                    label: "EMAIL",
                    value: <a href="mailto:stryker461@gmail.com">stryker461@gmail.com ↗</a>,
                  },
                ].map(({ label, value }) => (
                  <div className="hero-spec-row" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

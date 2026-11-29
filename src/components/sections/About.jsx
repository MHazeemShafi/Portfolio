import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../utils/webgl";

gsap.registerPlugin(ScrollTrigger);

const INFO_ROWS = [
  { label: "NAME", value: "Hazeem Shafi" },
  { label: "INSTITUTION", value: "P.A. College of Engineering" },
  { label: "PROGRAM", value: "Computer Science & Engineering" },
  { label: "EDUCATION", value: "B.E. Computer Science & Engineering — 2025–2029" },
  {
    label: "FOCUS",
    value: "Artificial Intelligence, Machine Learning and Software Development.",
  },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".about-portrait-wrap", {
        scale: 0.92,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-grid", start: "top 82%", once: true },
      });
      gsap.from(".about-row", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-rows", start: "top 84%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section about-section" ref={sectionRef} aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          {/* Left: Large circular portrait with orbital arc */}
          <div className="about-portrait-col">
            <div className="about-portrait-wrap">
              <svg
                className="about-orbital-arc"
                viewBox="0 0 420 420"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="210"
                  cy="210"
                  r="204"
                  stroke="rgba(126, 182, 255, 0.22)"
                  strokeWidth="1"
                  strokeDasharray="6 8"
                />
                <path
                  d="M 48 112 A 192 192 0 0 1 356 84"
                  stroke="rgba(77, 141, 255, 0.55)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="356" cy="84" r="3.5" fill="#7eb6ff" />
              </svg>
              <div className="about-portrait-frame">
                <img
                  src="/images/profile.jpg"
                  alt="Portrait of Hazeem Shafi"
                  loading="lazy"
                  onLoad={() => ScrollTrigger.refresh()}
                />
              </div>
            </div>
          </div>

          {/* Right: Serif heading + structured information rows */}
          <div className="about-info-col">
            <span className="section-eyebrow">01 / IDENTITY</span>
            <h2 className="section-heading" id="about-heading">
              About Me
            </h2>

            <dl className="about-rows">
              {INFO_ROWS.map(({ label, value }) => (
                <div className="about-row" key={label}>
                  <dt className="about-row-label">{label}</dt>
                  <dd className="about-row-value">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="about-socials" role="group" aria-label="Social links">
              <a
                className="icon-sq-btn cursor-target"
                href="https://github.com/MHazeemShafi"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <a
                className="icon-sq-btn cursor-target"
                href="mailto:stryker461@gmail.com"
                aria-label="Send email to stryker461@gmail.com"
                title="Email"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </a>
              <a
                className="icon-sq-btn cursor-target"
                href="https://in.linkedin.com/in/mohammed-hazeem-shafi-b06aa9386"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

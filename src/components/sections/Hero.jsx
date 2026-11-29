import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-eyebrow", { y: 24, opacity: 0, duration: 0.8 })
        .from(".hero-headline .line", { y: 60, opacity: 0, duration: 1, stagger: 0.12 }, "-=0.4")
        .from(".hero-bio", { y: 20, opacity: 0, duration: 0.7 }, "-=0.5")
        .from(".hero-actions .btn", { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.4")
        .from(".hero-spec", { y: 20, opacity: 0, duration: 0.7 }, "-=0.6")
        .from(".hero-scroll-hint", { opacity: 0, duration: 0.8 }, "-=0.2");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero" ref={sectionRef}>
      <div className="container">
        {/* Top bar: eyebrow + status */}
        <div className="hero-top">
          <div className="hero-eyebrow">
            <div className="hero-status">
              <span className="hero-status-dot" aria-hidden="true" />
              <span>Available for projects</span>
            </div>
          </div>
          <div className="hero-meta">
            <span className="hero-meta-item">P.A. College of Engineering · CSE</span>
            <span className="hero-meta-item">Mangalore, India</span>
          </div>
        </div>

        {/* Main headline */}
        <div className="hero-headline-wrap">
          <h1 className="hero-headline" aria-label="Building Intelligent Digital Experiences">
            <span className="line">BUILDING</span>
            <span className="line">INTELLIGENT</span>
            <em className="line hero-headline-em">DIGITAL EXPERIENCES.</em>
          </h1>
        </div>

        {/* Bottom: bio + actions + spec panel */}
        <div className="hero-bottom">
          <div className="hero-left">
            <p className="hero-bio">
              Computer Science Engineering undergraduate at P.A. College of Engineering — building
              desktop software, computer-vision systems, and browser-based web applications.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-arrow" href="#work">
                View Work
              </a>
              <a className="btn btn-outline btn-arrow" href="#contact">
                Get in Touch
              </a>
            </div>
          </div>

          {/* Spec / profile panel */}
          <aside className="hero-spec" aria-label="Profile details">
            <div className="hero-spec-head">
              <span>PROFILE</span>
              <span>2026 – 2029</span>
            </div>
            <dl className="hero-spec-list">
              <div className="hero-spec-row">
                <dt>DEGREE</dt>
                <dd>B.E. Computer Science</dd>
              </div>
              <div className="hero-spec-row">
                <dt>YEAR</dt>
                <dd>2nd Year Undergraduate</dd>
              </div>
              <div className="hero-spec-row">
                <dt>GITHUB</dt>
                <dd>
                  <a href="https://github.com/MHazeemshafi" target="_blank" rel="noreferrer">
                    MHazeemshafi ↗
                  </a>
                </dd>
              </div>
              <div className="hero-spec-row">
                <dt>LINKEDIN</dt>
                <dd>
                  <a
                    href="https://in.linkedin.com/in/mohammed-hazeem-shafi-b06aa9386"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Mohammed Hazeem Shafi ↗
                  </a>
                </dd>
              </div>
              <div className="hero-spec-row">
                <dt>EMAIL</dt>
                <dd>
                  <a href="mailto:stryker461@gmail.com">stryker461@gmail.com ↗</a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint" aria-hidden="true">
        <span className="hero-scroll-line" />
        <span className="hero-scroll-label">SCROLL</span>
      </div>
    </section>
  );
}

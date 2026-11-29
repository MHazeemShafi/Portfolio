import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discover",
    desc: "Understand the problem space, user needs, constraints, and technical landscape before writing a single line of code.",
  },
  {
    num: "02",
    title: "Plan",
    desc: "Architect clean data flows, component hierarchies, and interface structures with clarity and maintainability in mind.",
  },
  {
    num: "03",
    title: "Build",
    desc: "Implement iteratively with modern tooling, modular code, and attention to both performance and visual craft.",
  },
  {
    num: "04",
    title: "Refine",
    desc: "Test across viewports, polish interactions, eliminate edge-case bugs, and ship software that feels effortless to use.",
  },
];

export default function Process() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process-item", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".process-list", start: "top 82%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">How I Work</span>
          <h2 className="section-title">Process</h2>
        </div>

        <div className="process-list">
          {PROCESS_STEPS.map(({ num, title, desc }) => (
            <div className="process-item" key={num}>
              <span className="process-num index-num">{num}</span>
              <div className="process-body">
                <h3 className="process-title">{title}</h3>
                <p className="process-desc">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

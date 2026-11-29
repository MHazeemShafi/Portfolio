import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    num: "01",
    title: "AI & Machine Learning",
    desc: "Building intelligent systems with real-time object detection, computer vision pipelines, and AI-powered features using modern Python ML frameworks.",
    stack: ["Python", "OpenCV", "YOLO", "NumPy"],
  },
  {
    num: "02",
    title: "Full-Stack Web Development",
    desc: "End-to-end web platforms with React frontends, Supabase backends, real-time data, authentication, and cloud-ready deployment.",
    stack: ["React", "Supabase", "Vite", "JavaScript"],
  },
  {
    num: "03",
    title: "Frontend Engineering",
    desc: "Crafting performant, accessible browser interfaces — from Canvas API-driven tools to data-rich dashboards with charts and maps.",
    stack: ["JavaScript", "CSS", "Canvas API", "Leaflet"],
  },
  {
    num: "04",
    title: "Desktop Applications",
    desc: "Native-feeling desktop software with cross-platform GUI frameworks, real-time video processing, and hardware device integration.",
    stack: ["Python", "PySide6", "OpenCV", "Ultralytics"],
  },
  {
    num: "05",
    title: "Software Engineering",
    desc: "Strong foundations in data structures, algorithms, and systems programming across multiple paradigms and languages.",
    stack: ["C", "Java", "Python", "SQL"],
  },
  {
    num: "06",
    title: "Developer Tooling",
    desc: "Modern development workflows: version control, CI/CD, linting, package management, and cloud-based hosting and deployment.",
    stack: ["Git", "GitHub", "ESLint", "Vercel"],
  },
];

export default function Capabilities() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".capability-item", {
        y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ".capabilities-grid", start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="capabilities" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">What I Do</span>
          <h2 className="section-title">Capabilities</h2>
        </div>

        <div className="capabilities-grid">
          {CAPABILITIES.map(({ num, title, desc, stack }) => (
            <div className="capability-item" key={num}>
              <span className="capability-num index-num">{num}</span>
              <h3 className="capability-title">{title}</h3>
              <p className="capability-desc">{desc}</p>
              <ul className="capability-stack">
                {stack.map((s) => (
                  <li className="tag" key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

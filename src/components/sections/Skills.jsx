import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SKILL_GROUPS = [
  {
    id: "langs",
    title: "Programming Languages",
    skills: ["HTML", "CSS", "JavaScript", "Python", "Java", "C", "SQL"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    skills: ["React", "Vite", "Tailwind CSS", "Canvas API", "SVG", "JSZip"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    skills: ["Supabase", "Groq SDK", "GitHub REST API", "npm"],
  },
  {
    id: "db",
    title: "Databases",
    skills: ["MySQL", "Supabase (Postgres)", "NumPy"],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    skills: ["OpenCV", "Ultralytics YOLO", "PySide6", "Groq SDK"],
  },
  {
    id: "tools",
    title: "Developer Tools & Platforms",
    skills: ["Git", "GitHub", "ESLint", "VS Code", "GitHub Pages", "Vercel"],
  },
];

export default function Skills() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-group", {
        y: 24, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: ".skills-grid", start: "top 82%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className="section" ref={ref} aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Skills &amp; Technologies</div>
          <h2 className="section-heading" id="skills-heading">
            Technologies I work with
          </h2>
        </div>

        <div className="skills-grid" role="list">
          {SKILL_GROUPS.map(({ id, title, skills }) => (
            <div className="skill-group" key={id} role="listitem">
              <h3 className="skill-group-title">{title}</h3>
              <ul className="skill-tags" aria-label={`${title} skills`}>
                {skills.map((skill) => (
                  <li className="tag" key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

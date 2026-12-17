import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILL_CATEGORIES, skillsData } from "../../data/skills";
import { prefersReducedMotion } from "../../utils/webgl";

gsap.registerPlugin(ScrollTrigger);

const SkillsScene = lazy(() => import("../../scenes/SkillsScene"));

export default function Skills() {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [listMode, setListMode] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".skills-section .section-header-row, .skills-filters, .skills-stage", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".skills-section", start: "top 84%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const visibleSkills =
    activeCategory === "ALL"
      ? skillsData
      : skillsData.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section skills-section" ref={sectionRef} aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">03 / TOOLKIT</span>
            <h2 className="section-heading" id="skills-heading">
              Skills
            </h2>
          </div>

          <div className="skills-controls-right">
            <span className="drag-hint" aria-hidden="true">
              EXPLORE THE TOOLKIT
            </span>
            <button
              type="button"
              className="skills-view-toggle cursor-target"
              onClick={() => setListMode((v) => !v)}
              aria-pressed={listMode}
            >
              {listMode ? "3D Constellation" : "Accessible List"}
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="skills-filters" role="group" aria-label="Filter skills by category">
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill cursor-target${activeCategory === category ? " is-active" : ""}`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 3D Interactive Typography Constellation or Accessible List View */}
        {!listMode ? (
          <div className="skills-stage">
            <Suspense
              fallback={
                <div className="scene-loading">
                  <span>MAPPING SKILL CONSTELLATION...</span>
                </div>
              }
            >
              <SkillsScene skills={skillsData} activeCategory={activeCategory} />
            </Suspense>

            {/* Screen-reader accessible mirror */}
            <ul className="sr-only" aria-label="Verified technical skills">
              {visibleSkills.map((s) => (
                <li key={s.name}>
                  {s.name} ({s.category})
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ul className="skills-accessible-grid" aria-label="Verified technical skills list">
            {visibleSkills.map((skill) => (
              <li key={skill.name} className="skills-accessible-item">
                <span className="skills-accessible-name">{skill.name}</span>
                <span className="skills-accessible-cat">{skill.category}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

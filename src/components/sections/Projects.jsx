import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { projects } from "../../data/projects";
import airmeshImg from "../../assets/projects/airmesh.png";
import pixelshrinkImg from "../../assets/projects/pixelshrink.png";
import nexsightImg from "../../assets/projects/nexsight.png";

const ProjectScene = lazy(() => import("../../scenes/ProjectScene"));

const PROJECT_IMAGES = {
  airmesh: airmeshImg,
  pixelshrink: pixelshrinkImg,
  nexsight: nexsightImg,
};

export default function Projects() {
  const [selectedSlug, setSelectedSlug] = useState(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const selectedProject = projects.find((p) => p.slug === selectedSlug) || null;

  const handleSelect = (slug, triggerEl = null) => {
    if (triggerEl) lastTriggerRef.current = triggerEl;
    setSelectedSlug((prev) => (prev === slug ? null : slug));
  };

  useEffect(() => {
    if (!selectedProject) return;
    closeBtnRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSelectedSlug(null);
        lastTriggerRef.current?.focus?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject]);

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">02 / PLANETARY SYSTEM</span>
            <h2 className="section-heading" id="projects-heading">
              Projects
            </h2>
          </div>
          <p className="section-caption">
            Select any planet in orbit to inspect architecture, stack, and live links.
          </p>
        </div>

        {/* Accessible planet selector bar (keyboard, touch, mobile parity) */}
        <div className="planet-selector-bar" role="group" aria-label="Select project planet">
          {projects.map((p) => (
            <button
              key={p.slug}
              type="button"
              className={`planet-pill${selectedSlug === p.slug ? " is-active" : ""}`}
              onClick={(e) => handleSelect(p.slug, e.currentTarget)}
              aria-pressed={selectedSlug === p.slug}
            >
              <span
                className="planet-pill-dot"
                style={{ background: p.planet.primaryColor }}
                aria-hidden="true"
              />
              <span className="planet-pill-num">{p.number}</span>
              <span>{p.name}</span>
            </button>
          ))}
        </div>

        {/* 3D Planetary Composition Stage */}
        <div className="projects-stage">
          <Suspense
            fallback={
              <div className="scene-loading">
                <span>INITIALIZING ORBITAL SYSTEM...</span>
              </div>
            }
          >
            <ProjectScene
              projects={projects}
              selectedSlug={selectedSlug}
              onSelect={(slug) => handleSelect(slug)}
            />
          </Suspense>

          {/* Selected Planet Detail Panel */}
          {selectedProject && (
            <aside
              className="project-detail-panel"
              role="dialog"
              aria-modal="false"
              aria-labelledby="project-detail-title"
            >
              <div className="project-detail-head">
                <div>
                  <span className="project-detail-meta">
                    {selectedProject.number} · {selectedProject.category.toUpperCase()}
                  </span>
                  <h3 className="project-detail-title" id="project-detail-title">
                    {selectedProject.name}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="icon-sq-btn"
                  onClick={() => {
                    setSelectedSlug(null);
                    lastTriggerRef.current?.focus?.();
                  }}
                  aria-label="Close project details"
                >
                  ✕
                </button>
              </div>

              {PROJECT_IMAGES[selectedProject.image] && (
                <div className="project-detail-thumb">
                  <img
                    src={PROJECT_IMAGES[selectedProject.image]}
                    alt={`${selectedProject.name} interface screenshot`}
                    loading="lazy"
                  />
                </div>
              )}

              {selectedProject.event && (
                <div className="project-detail-event">
                  <span>{selectedProject.event}</span>
                  {selectedProject.role && <span>Role: {selectedProject.role}</span>}
                  {selectedProject.hostedBy && <span>{selectedProject.hostedBy}</span>}
                </div>
              )}

              <p className="project-detail-desc">{selectedProject.description}</p>

              <ul className="project-detail-stack" aria-label="Technologies used">
                {selectedProject.technologies.map((tech) => (
                  <li key={tech} className="tech-chip">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-detail-actions">
                <a
                  className="cosmic-btn cosmic-btn--primary"
                  href={selectedProject.repository}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
                {selectedProject.live && (
                  <a
                    className="cosmic-btn cosmic-btn--outline"
                    href={selectedProject.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}

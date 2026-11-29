import { lazy, Suspense } from "react";
import { projects } from "../../data/projects";

const ProjectScene = lazy(() => import("../../scenes/ProjectScene"));

export default function Projects() {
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
            Hover a planet to inspect its mission brief. Click any planet to open its GitHub repository.
          </p>
        </div>

        {/* Planets-only 3D cosmic showcase */}
        <div className="projects-stage">
          <Suspense
            fallback={
              <div className="scene-loading">
                <span>INITIALIZING ORBITAL SYSTEM...</span>
              </div>
            }
          >
            <ProjectScene projects={projects} />
          </Suspense>
        </div>

        {/* Accessible & touch-friendly planet index (no hover required on mobile) */}
        <ul className="planet-mobile-index" aria-label="Project repositories">
          {projects.map((p) => (
            <li key={p.slug}>
              <a
                href={p.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="planet-mobile-link cursor-target"
              >
                <span className="planet-mobile-head">
                  <span className="planet-label-num">{p.number} · {p.category}</span>
                  <span className="planet-mobile-title">{p.name} ↗</span>
                </span>
                <span className="planet-mobile-desc">{p.shortDesc}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

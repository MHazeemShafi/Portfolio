import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../../data/projects";
import DepthCarousel from "../ui/DepthCarousel";
import ScrollExpand from "../ui/ScrollExpand";
import RippleDistortion from "../ui/RippleDistortion";
import airmesh from "../../assets/projects/airmesh.png";
import pixelshrink from "../../assets/projects/pixelshrink.png";
import nexsight from "../../assets/projects/nexsight.png";

gsap.registerPlugin(ScrollTrigger);

// Map slug → imported image
const PROJECT_IMAGES = {
  airmesh: airmesh,
  pixelshrink: pixelshrink,
  nexsight: nexsight,
};

function ProjectCard({ project, isActive: _isActive }) {
  const img = PROJECT_IMAGES[project.slug];

  return (
    <div
      style={{
        background: "var(--bg-white)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Image — use ScrollExpand on featured, RippleDistortion on airmesh, plain otherwise */}
      <div style={{ height: 260, flexShrink: 0 }}>
        {img ? (
          project.slug === "airmesh" ? (
            <RippleDistortion src={img} alt={`${project.name} screenshot`} style={{ height: "100%" }} />
          ) : (
            <img
              src={img}
              alt={`${project.name} screenshot`}
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          )
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "var(--bg-secondary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>
              {project.name}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "1.25rem 1.5rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
          <span className="index-num">{project.number}</span>
          <span className="tag tag--blue">{project.category}</span>
          {project.role && <span className="tag tag--orange">{project.role}</span>}
        </div>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", fontWeight: 400, letterSpacing: "-0.01em", color: "var(--text-primary)" }}>
          {project.name}
        </h3>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.6, flexGrow: 1 }}>
          {project.description}
        </p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {project.technologies.slice(0, 5).map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

function ProjectMeta({ project }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
      <div>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 400, color: "var(--text-primary)" }}>
          {project.name}
        </p>
        {project.event && (
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-tertiary)", letterSpacing: "0.04em", marginTop: "0.2rem" }}>
            {project.event}
          </p>
        )}
      </div>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <a className="btn btn-sm btn-outline" href={project.repository} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>
          GitHub ↗
        </a>
        {project.live && (
          <a className="btn btn-sm btn-blue" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}>
            Live ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-row", {
        y: 28, opacity: 0, duration: 0.75, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ".projects-list", start: "top 82%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  // Build carousel items from projects
  const carouselItems = projects.map((p) => ({
    id: p.slug,
    label: p.name,
    renderCard: (isActive) => <ProjectCard project={p} isActive={isActive} />,
    renderMeta: () => <ProjectMeta project={p} />,
  }));

  return (
    <section id="work" className="section" ref={ref} aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Selected Work</div>
          <h2 className="section-heading" id="work-heading">Projects</h2>
        </div>

        {/* Scroll Expand hero — featured project (AirMesh) */}
        <div style={{ marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
          <ScrollExpand maxRadius={20} startScale={0.92}>
            <div style={{ position: "relative", borderRadius: "inherit", overflow: "hidden", background: "var(--bg-dark)" }}>
              <img
                src={airmesh}
                alt="AirMesh — air pollution monitoring platform screenshot"
                style={{ width: "100%", height: "clamp(280px, 45vw, 560px)", objectFit: "cover", opacity: 0.85 }}
                loading="lazy"
              />
              <div style={{
                position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                justifyContent: "flex-end", padding: "clamp(1.5rem, 3vw, 2.5rem)",
                background: "linear-gradient(to top, rgba(32,33,31,0.9) 0%, transparent 60%)",
              }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "rgba(245,243,238,0.5)", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>
                  Featured Project · 01
                </span>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-3xl)", fontWeight: 400, color: "#F5F3EE", letterSpacing: "-0.02em" }}>
                  AirMesh
                </h3>
                <p style={{ fontSize: "var(--text-sm)", color: "rgba(245,243,238,0.65)", maxWidth: "50ch", marginTop: "0.4rem" }}>
                  Air pollution monitoring platform developed during Embed Thon — Agentic AI Hackathon
                </p>
              </div>
            </div>
          </ScrollExpand>
        </div>

        {/* Depth Carousel — Projects */}
        <div style={{ marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
          <DepthCarousel
            items={carouselItems}
            instanceId="projects"
            height="clamp(380px, 48vw, 520px)"
          />
        </div>

        {/* Accessible list (always visible) */}
        <div style={{ marginTop: "clamp(3rem, 6vw, 5rem)" }}>
          <p className="eyebrow" style={{ marginBottom: "1.5rem" }}>All Projects</p>
          <div className="projects-list" role="list">
            {projects.map((p) => (
              <article className="project-row" key={p.slug} role="listitem">
                <span className="project-row-num index-num" aria-hidden="true">{p.number}</span>
                <div className="project-row-info">
                  <h3 className="project-row-name">{p.name}</h3>
                  <p className="project-row-desc">{p.description}</p>
                  <ul className="project-row-tags" aria-label="Technologies">
                    {p.technologies.map((t) => <li className="tag" key={t}>{t}</li>)}
                  </ul>
                </div>
                <div className="project-row-links">
                  <a className="btn btn-sm btn-outline" href={p.repository} target="_blank" rel="noreferrer" aria-label={`${p.name} GitHub`}>
                    GitHub ↗
                  </a>
                  {p.live && (
                    <a className="btn btn-sm btn-blue" href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.name} live demo`}>
                      Live ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../../data/projects";
import airmesh from "../../assets/projects/airmesh.png";
import pixelshrink from "../../assets/projects/pixelshrink.png";
import nexsight from "../../assets/projects/nexsight.png";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = { AIRMESH: airmesh, PixelShrink: pixelshrink, NexSight: nexsight };

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".project-item").forEach((item) => {
        gsap.from(item, {
          y: 40, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 85%", once: true },
        });

        // Clip-path image reveal
        const img = item.querySelector(".project-item-img");
        if (img) {
          gsap.from(img, {
            clipPath: "inset(0 100% 0 0)",
            duration: 1.1, ease: "power3.inOut",
            scrollTrigger: { trigger: item, start: "top 80%", once: true },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Selected Work</span>
          <h2 className="section-title">Projects</h2>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-item" key={project.name}>
              {/* Number */}
              <span className="project-item-num index-num">{project.number}</span>

              {/* Info column */}
              <div className="project-item-info">
                <div className="project-item-top">
                  <h3 className="project-item-title">{project.name}</h3>
                  <span className="project-item-category tag">{project.category}</span>
                </div>
                <p className="project-item-desc">{project.description}</p>
                <ul className="project-item-tags">
                  {project.technologies.map((tech) => (
                    <li className="tag" key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="project-item-links">
                  <a
                    href={project.repository}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    GitHub ↗
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Media */}
              {IMAGES[project.name] && (
                <div className="project-item-media">
                  <img
                    className="project-item-img"
                    src={IMAGES[project.name]}
                    alt={project.name + " screenshot"}
                    loading="lazy"
                    style={{ clipPath: "inset(0 0% 0 0)" }}
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

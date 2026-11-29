import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { achievementEntry, educationTimeline } from "../../data/education";
import { prefersReducedMotion } from "../../utils/webgl";

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".timeline-entry", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".timeline-list", start: "top 82%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section" ref={sectionRef} aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">03 / MISSION LOG</span>
            <h2 className="section-heading" id="experience-heading">
              Education &amp; Experience
            </h2>
          </div>
        </div>

        <div className="timeline-list" role="list">
          {educationTimeline.map((item) => (
            <article className="timeline-entry" key={item.id} role="listitem">
              <div className="timeline-rail" aria-hidden="true">
                <span className="timeline-node" />
                <span className="timeline-connector" />
              </div>

              <div className="timeline-meta">
                <span className="timeline-index">{item.index}</span>
                <span className="timeline-type">{item.type}</span>
                <span className="timeline-period">{item.period}</span>
              </div>

              <div className="timeline-body">
                <h3 className="timeline-title">{item.institution}</h3>
                <p className="timeline-subtitle">
                  {item.program} · <span>{item.status}</span>
                </p>
                <p className="timeline-desc">{item.details}</p>
              </div>
            </article>
          ))}

          {/* Hackathon Achievement */}
          <article className="timeline-entry timeline-entry--achievement" role="listitem">
            <div className="timeline-rail" aria-hidden="true">
              <span className="timeline-node timeline-node--accent" />
            </div>

            <div className="timeline-meta">
              <span className="timeline-index">{achievementEntry.index}</span>
              <span className="timeline-type">{achievementEntry.type}</span>
              <span className="timeline-period">PROJECT · {achievementEntry.project.toUpperCase()}</span>
            </div>

            <div className="timeline-body">
              <h3 className="timeline-title">{achievementEntry.title}</h3>
              <p className="timeline-subtitle">
                Role: {achievementEntry.role} · {achievementEntry.organizer}
              </p>
              <p className="timeline-desc">{achievementEntry.details}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

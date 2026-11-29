import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ACHIEVEMENTS = [
  {
    id: "embedthon",
    date: "Nov 2026",
    title: "Embed Thon — Agentic AI Hackathon",
    org: "Embed Club & Dept. of CSE · P.A. College of Engineering",
    role: "Full Stack Developer",
    desc: "Built AirMesh — an air pollution monitoring and alert platform — during this agentic AI hackathon. Responsible for the full-stack architecture: React frontend, Supabase backend, Leaflet maps, and AI-assisted insights via Groq SDK.",
  },
  {
    id: "founders-arena",
    date: "Nov 2026",
    title: "The Founder's Arena",
    org: "P.A. College of Engineering, Mangalore",
    role: "Participant",
    desc: "Participated in this two-day hackathon and startup pitch competition, gaining experience in rapid prototyping and presenting technical ideas to a judging panel.",
  },
  {
    id: "ieee-robotics",
    date: "Nov 2026",
    title: "Autonomous Mobile Robotics Workshop",
    org: "P.A. College of Engineering — IEEE Week",
    role: "Participant",
    desc: "Attended hands-on sessions on autonomous mobile robotics systems during IEEE Week at P.A. College of Engineering.",
  },
  {
    id: "cyber",
    date: "Sep 2026",
    title: "Code It. Secure It.",
    org: "P.A. College of Engineering",
    role: "Participant",
    desc: "Completed a two-day workshop on web development security practices and cyber awareness.",
  },
];

export default function Achievements() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".achievement-item", {
        y: 28, opacity: 0, duration: 0.75, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ".achievements-list", start: "top 82%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="achievements" className="section" ref={ref} aria-labelledby="achievements-heading">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Achievements &amp; Experience</div>
          <h2 className="section-heading" id="achievements-heading">
            Events &amp; Participation
          </h2>
        </div>

        <div className="achievements-list" role="list">
          {ACHIEVEMENTS.map(({ id, date, title, org, role, desc }) => (
            <article className="achievement-item" key={id} role="listitem">
              <div className="achievement-date" aria-label={`Date: ${date}`}>{date}</div>
              <div className="achievement-body">
                <h3 className="achievement-title">{title}</h3>
                <p className="achievement-org">{org}</p>
                <span className="achievement-role" aria-label={`Role: ${role}`}>
                  <span aria-hidden="true">◆</span> {role}
                </span>
                <p className="achievement-desc">{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

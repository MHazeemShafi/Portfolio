import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: "3",    label: "Projects Built" },
  { value: "4",    label: "Certificates" },
  { value: "2026", label: "Year Started" },
  { value: "CSE",  label: "Discipline" },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-heading", {
        y: 50, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".about-heading", start: "top 80%" },
      });

      gsap.from(".about-para", {
        y: 30, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".about-body", start: "top 80%" },
      });

      gsap.from(".about-stat", {
        y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ".about-stats", start: "top 85%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section" ref={sectionRef}>
      <div className="container">
        <span className="section-label">About</span>

        <div className="about-grid">
          {/* Left: editorial heading */}
          <div className="about-heading-col">
            <h2 className="about-heading">
              BEYOND CODE.
              <br />
              <em>BUILT WITH CURIOSITY.</em>
            </h2>
          </div>

          {/* Right: body paragraphs */}
          <div className="about-body">
            <p className="about-para">
              I'm Mohammed Hazeem Shafi — a Computer Science Engineering undergraduate at P.A.
              College of Engineering, Mangalore. I build things that sit at the intersection of
              functionality and design.
            </p>
            <p className="about-para">
              My work spans browser-based tools, full-stack web platforms, and computer-vision
              desktop applications. I'm drawn to problems that require both careful engineering and
              a thoughtful interface.
            </p>
            <p className="about-para">
              Currently exploring machine learning, real-time systems, and the architecture of
              intelligent software — always with an eye toward what genuinely serves the user.
            </p>
          </div>
        </div>

        {/* Stats strip */}
        <div className="about-stats">
          {STATS.map(({ value, label }) => (
            <div className="about-stat" key={label}>
              <span className="about-stat-num">{value}</span>
              <span className="about-stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

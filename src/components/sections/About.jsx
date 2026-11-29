import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-heading", {
        y: 40, opacity: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".about-heading", start: "top 82%", once: true },
      });
      gsap.from(".about-para", {
        y: 24, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ".about-body", start: "top 82%", once: true },
      });
      gsap.from(".about-stat", {
        y: 20, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: ".about-stats", start: "top 85%", once: true },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section" ref={ref} aria-labelledby="about-heading-id">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">About</div>
        </div>

        <div className="about-grid">
          {/* Left: editorial heading */}
          <div>
            <h2 className="about-heading" id="about-heading-id">
              Writing software<br />
              <em>worth using.</em>
            </h2>
          </div>

          {/* Right: body */}
          <div className="about-body">
            <p className="about-para">
              I&apos;m Mohammed Hazeem Shafi, a Computer Science Engineering undergraduate at
              P.A. College of Engineering, Mangalore. I build software that sits where
              engineering precision meets practical usefulness.
            </p>
            <p className="about-para">
              My work spans full-stack web platforms, browser-side utilities, and
              computer-vision desktop applications. I&apos;m drawn to problems that benefit
              from both careful architecture and a thoughtful user experience.
            </p>
            <p className="about-para">
              Currently exploring machine learning, AI-integrated applications, and the design
              of real-time systems — always learning through implementation rather than
              just reading about it.
            </p>
            <div className="about-interests" role="list" aria-label="Technical interests">
              {["Artificial Intelligence", "Machine Learning", "Full-Stack Web", "Computer Vision", "Software Engineering"].map((interest) => (
                <span className="tag tag--blue" key={interest} role="listitem">{interest}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="about-stats" role="list" aria-label="Quick stats">
          {[
            { num: "4",    label: "Projects Built" },
            { num: "5",    label: "Certificates" },
            { num: "2026", label: "Year Started" },
            { num: "CSE",  label: "Discipline" },
          ].map(({ num, label }) => (
            <div className="about-stat" key={label} role="listitem">
              <span className="about-stat-num">{num}</span>
              <span className="about-stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

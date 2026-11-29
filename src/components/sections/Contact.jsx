import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("stryker461@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:stryker461@gmail.com";
    }
  };

  return (
    <section id="contact" className="section section--sm">
      <div className="container">
        <div className="contact-wrap">
          <span className="section-label">Contact</span>
          <h2 className="contact-heading">
            LET&apos;S BUILD
            <br />
            <em>SOMETHING MEANINGFUL.</em>
          </h2>
          <p className="contact-sub">
            Open to internships, collaborative software projects, and conversations around AI,
            computer vision, and web engineering.
          </p>
          <a className="contact-email" href="mailto:stryker461@gmail.com">
            stryker461@gmail.com
          </a>
          <div className="contact-links">
            <a
              className="btn btn-primary"
              href="https://github.com/MHazeemshafi"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              className="btn btn-outline"
              href="https://in.linkedin.com/in/mohammed-hazeem-shafi-b06aa9386"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <button type="button" className="btn btn-outline" onClick={copyEmail}>
              {copied ? "Email Copied ✓" : "Copy Email"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

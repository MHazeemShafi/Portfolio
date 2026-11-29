import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText("stryker461@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:stryker461@gmail.com";
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="eyebrow">Contact</div>
        <div className="contact-wrap">
          <h2 className="contact-heading" id="contact-heading">
            Let&apos;s work<br />
            <em>on something.</em>
          </h2>
          <p className="contact-sub">
            Open to internships, collaborative software projects, and conversations
            around AI, computer vision, and full-stack engineering.
          </p>
          <a className="contact-email-link" href="mailto:stryker461@gmail.com">
            stryker461@gmail.com
          </a>
          <div className="contact-links" role="group" aria-label="Contact options">
            <a
              className="btn btn-blue"
              href="https://github.com/MHazeemshafi"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              GitHub ↗
            </a>
            <a
              className="btn btn-outline"
              href="https://in.linkedin.com/in/mohammed-hazeem-shafi-b06aa9386"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              LinkedIn ↗
            </a>
            <button type="button" className="btn btn-outline" onClick={copy} aria-label="Copy email address">
              {copied ? "Copied ✓" : "Copy Email"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

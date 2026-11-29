import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certificates } from "../../data/certificates";

gsap.registerPlugin(ScrollTrigger);

function resolvePublicAsset(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL || "/";
  return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

export default function Recognition() {
  const sectionRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cert-card", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".certs-grid", start: "top 82%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedCert]);

  return (
    <section id="recognition" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Recognition</span>
          <h2 className="section-title">Certificates &amp; Events</h2>
        </div>

        <div className="certs-grid">
          {certificates.map((cert) => (
            <button
              type="button"
              className="cert-card"
              key={cert.title}
              onClick={() => setSelectedCert(cert)}
              aria-label={`View certificate: ${cert.title}`}
            >
              <div className="cert-card-img">
                <img
                  src={resolvePublicAsset(cert.image)}
                  alt={`${cert.title} — ${cert.institution}`}
                  loading="lazy"
                />
              </div>
              <div className="cert-card-body">
                <h3 className="cert-card-title">{cert.title}</h3>
                <p className="cert-card-meta">
                  {cert.institution} · {cert.year}
                </p>
                {cert.details && <p className="cert-card-meta">{cert.details}</p>}
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedCert && (
        <div
          className="modal-backdrop is-open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 className="modal-title" id="cert-modal-title">
                  {selectedCert.title}
                </h3>
                <p className="cert-card-meta">
                  {selectedCert.institution} · {selectedCert.year}
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <img
                src={resolvePublicAsset(selectedCert.image)}
                alt={`${selectedCert.title} certificate`}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

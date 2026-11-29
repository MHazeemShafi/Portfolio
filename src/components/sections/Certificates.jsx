import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certificates } from "../../data/certificates";
import DepthCarousel from "../ui/DepthCarousel";

gsap.registerPlugin(ScrollTrigger);

function resolveAsset(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL ?? "/";
  return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

function CertImage({ cert, style }) {
  const [failed, setFailed] = useState(false);

  if (failed || !cert.image) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          minHeight: 160,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.35rem",
          padding: "1rem",
          textAlign: "center",
          background: "var(--bg-secondary)",
          color: "var(--text-tertiary)",
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-xs)",
        }}
      >
        <span>{cert.institution}</span>
        <span>Certificate image pending</span>
      </div>
    );
  }

  return (
    <img
      src={resolveAsset(cert.image)}
      alt={`${cert.title} certificate from ${cert.institution}`}
      loading="lazy"
      style={style}
      onError={() => setFailed(true)}
    />
  );
}

function CertCard({ cert, isActive }) {
  return (
    <div
      style={{
        background: isActive ? "#fff" : "var(--bg-secondary)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Certificate image — preserve aspect ratio */}
      <div style={{ flex: 1, background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <CertImage
          cert={cert}
          style={{ width: "100%", height: "100%", objectFit: "contain", maxHeight: 280 }}
        />
      </div>
      {/* Meta */}
      <div style={{ padding: "1rem 1.25rem", borderTop: "1px solid var(--border-subtle)", background: "#fff" }}>
        <p style={{ fontSize: "var(--text-sm)", fontWeight: 500, color: "var(--text-primary)", lineHeight: 1.4 }}>
          {cert.title}
        </p>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-tertiary)", marginTop: "0.2rem" }}>
          {cert.issuer} · {cert.month || cert.year}
        </p>
      </div>
    </div>
  );
}

function CertMeta({ cert }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
      <div>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 400, color: "var(--text-primary)" }}>
          {cert.title}
        </p>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-tertiary)", letterSpacing: "0.04em", marginTop: "0.2rem" }}>
          {cert.issuer} {cert.month ? `· ${cert.month}` : ""} · {cert.category}
        </p>
      </div>
      {cert.details && (
        <p style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>{cert.details}</p>
      )}
    </div>
  );
}

export default function Certificates() {
  const ref = useRef(null);
  const closeBtnRef = useRef(null);
  const triggerRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cert-card", {
        y: 24, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: ".certs-grid", start: "top 85%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    triggerRef.current = document.activeElement;
    closeBtnRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") setSelectedCert(null); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus?.();
    };
  }, [selectedCert]);

  // Build carousel items — Certificates carousel is INDEPENDENT from Projects carousel
  const carouselItems = certificates.map((cert) => ({
    id: cert.id,
    label: cert.title,
    renderCard: (isActive) => <CertCard cert={cert} isActive={isActive} />,
    renderMeta: () => <CertMeta cert={cert} />,
  }));

  return (
    <section id="certificates" className="section" ref={ref} aria-labelledby="certs-heading">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Certificates &amp; Recognition</div>
          <h2 className="section-heading" id="certs-heading">
            Courses &amp; Events
          </h2>
          <p style={{ fontSize: "var(--text-md)", color: "var(--text-secondary)", marginTop: "0.75rem", maxWidth: "55ch" }}>
            Certificates from online courses, workshops, and hackathon participation.
          </p>
        </div>

        {/* Independent Certificates Depth Carousel */}
        <div style={{ marginBottom: "clamp(3rem, 5vw, 4.5rem)" }}>
          <DepthCarousel
            items={carouselItems}
            instanceId="certificates"
            height="clamp(320px, 42vw, 460px)"
          />
        </div>

        {/* Accessible grid fallback */}
        <div className="certs-grid">
          {certificates.map((cert) => (
            <button
              type="button"
              className="cert-card"
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              aria-label={`View ${cert.title} certificate`}
            >
              <div className="cert-card-img">
                <CertImage cert={cert} />
              </div>
              <div className="cert-card-body">
                <h3 className="cert-card-title">{cert.title}</h3>
                <p className="cert-card-meta">{cert.institution} · {cert.year}</p>
                {cert.details && <p className="cert-card-meta">{cert.details}</p>}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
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
                <h3 className="modal-title" id="cert-modal-title">{selectedCert.title}</h3>
                <p className="cert-card-meta">{selectedCert.institution} · {selectedCert.year}</p>
              </div>
              <button ref={closeBtnRef} type="button" className="modal-close" onClick={() => setSelectedCert(null)} aria-label="Close">×</button>
            </div>
            <div className="modal-body">
              <CertImage cert={selectedCert} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

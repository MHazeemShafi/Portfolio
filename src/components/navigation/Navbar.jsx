import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { label: "ABOUT", id: "about" },
  { label: "PROJECTS", id: "projects" },
  { label: "EXPERIENCE", id: "experience" },
  { label: "SKILLS", id: "skills" },
  { label: "CONTACT", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const triggerRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { root: null, rootMargin: "-28% 0px -55% 0px", threshold: 0 }
    );
    ["hero", ...NAV_ITEMS.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const navigate = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header className={`nav${scrolled ? " is-scrolled" : ""}`} role="banner">
        <div className="nav-inner">
          <a
            href="#hero"
            className="nav-logo cursor-target"
            onClick={(e) => navigate(e, "hero")}
            aria-label="Hazeem Shafi — back to top"
          >
            HAZEEM
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav-link cursor-target${activeId === id ? " is-active" : ""}`}
                onClick={(e) => navigate(e, id)}
                aria-current={activeId === id ? "page" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>

          <button
            ref={triggerRef}
            type="button"
            className={`nav-trigger${menuOpen ? " is-open" : ""}`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-nav"
        className={`nav-overlay${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav className="nav-overlay-links" aria-label="Mobile navigation links">
          {NAV_ITEMS.map(({ label, id }, i) => (
            <a
              key={id}
              ref={i === 0 ? firstLinkRef : undefined}
              href={`#${id}`}
              className="nav-overlay-link"
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => navigate(e, id)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-overlay-foot">
          <a
            href="https://github.com/MHazeemShafi"
            target="_blank"
            rel="noreferrer"
            tabIndex={menuOpen ? 0 : -1}
          >
            GitHub ↗
          </a>
          <a
            href="https://in.linkedin.com/in/mohammed-hazeem-shafi-b06aa9386"
            target="_blank"
            rel="noreferrer"
            tabIndex={menuOpen ? 0 : -1}
          >
            LinkedIn ↗
          </a>
          <a href="mailto:stryker461@gmail.com" tabIndex={menuOpen ? 0 : -1}>
            Email
          </a>
        </div>
      </div>
    </>
  );
}

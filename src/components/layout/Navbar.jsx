import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { label: "Home",         id: "hero" },
  { label: "About",        id: "about" },
  { label: "Work",         id: "work" },
  { label: "Capabilities", id: "capabilities" },
  { label: "Contact",      id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [activeId, setActiveId]   = useState("hero");
  const triggerRef = useRef(null);
  const firstLinkRef = useRef(null);

  /* Scrolled state */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { root: null, rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Body scroll lock & keyboard */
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
          <a href="#hero" className="nav-logo" onClick={(e) => navigate(e, "hero")} aria-label="Hazeem Shafi — home">
            Hazeem Shafi
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav-link${activeId === id ? " is-active" : ""}`}
                onClick={(e) => navigate(e, id)}
                aria-current={activeId === id ? "page" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <a href="#contact" className="btn btn-outline nav-cta" onClick={(e) => navigate(e, "contact")}
               style={{ display: "none" }}
               id="nav-cta-desktop">
              Get in touch
            </a>
            <button
              ref={triggerRef}
              className={`nav-trigger${menuOpen ? " is-open" : ""}`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-nav"
        className={`nav-overlay${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="nav-overlay-links" aria-label="Mobile navigation">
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
          <div className="nav-overlay-socials">
            <a href="https://github.com/MHazeemshafi" target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>
              GitHub
            </a>
            <a href="https://in.linkedin.com/in/mohammed-hazeem-shafi-b06aa9386" target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>
              LinkedIn
            </a>
            <a href="mailto:stryker461@gmail.com" tabIndex={menuOpen ? 0 : -1}>
              Email
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

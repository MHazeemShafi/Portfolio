export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <span className="footer-name">Mohammed Hazeem Shafi</span>
          <span className="footer-copy">© 2026 · Mangalore, India</span>
          <div className="footer-links">
            <a
              className="footer-link"
              href="https://github.com/MHazeemshafi"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="footer-link"
              href="https://in.linkedin.com/in/mohammed-hazeem-shafi-b06aa9386"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a className="footer-link" href="mailto:stryker461@gmail.com">
              Email
            </a>
            <a className="footer-link" href="#hero" onClick={scrollToTop}>
              Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

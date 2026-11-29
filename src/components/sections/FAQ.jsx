import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "What technologies do you work with?",
    a: "My primary stack spans Python (OpenCV, Ultralytics YOLO, PySide6, NumPy), JavaScript & React (Vite, Supabase, Canvas API, Leaflet, Recharts), alongside foundational languages like C, Java, and SQL.",
  },
  {
    q: "What is AIRMESH?",
    a: "AIRMESH is an air pollution monitoring web platform that provides environmental air quality data, interactive mapping, real-time charts, and timely pollution alerts and notifications.",
  },
  {
    q: "What projects have you developed?",
    a: "Alongside AIRMESH, I built PixelShrink — a client-side browser image compression utility with batch ZIP export — and NexSight, a Python desktop computer-vision app for real-time YOLO object detection and tracking.",
  },
  {
    q: "What areas of technology interest you most?",
    a: "I'm particularly focused on computer vision, machine learning, full-stack web engineering, and building responsive, well-crafted interfaces for real-world tools.",
  },
  {
    q: "Where can I explore your code and projects?",
    a: "All of my public repositories are available on GitHub at github.com/MHazeemshafi, and live demos like PixelShrink are linked directly in the Selected Work section above.",
  },
  {
    q: "How can I contact you?",
    a: "You can reach me directly by email at stryker461@gmail.com or connect with me on LinkedIn and GitHub using the links below.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Common Questions</h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div className={`faq-item${isOpen ? " is-open" : ""}`} key={item.q}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                >
                  <span className="faq-question">{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">
                    +
                  </span>
                </button>
                <div className="faq-answer">
                  <div className="faq-answer-inner">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

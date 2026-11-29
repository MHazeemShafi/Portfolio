const ITEMS = [
  "React", "Python", "OpenCV", "JavaScript",
  "YOLO Object Detection", "Vite", "Supabase",
  "Computer Vision", "Full Stack Development",
  "Machine Learning", "Node.js", "GitHub",
];

export default function Ticker() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span className="ticker-item" key={i}>
            {item}
            <span className="ticker-dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

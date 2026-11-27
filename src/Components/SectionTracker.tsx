import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "home", selector: "#home", label: "HOME", x: 54, y: -85 },
  { id: "about", selector: "#about", label: "ABOUT", x: 70, y: -51 },
  { id: "activity", selector: ".github-section", label: "ACTIVITY", x: 78, y: -17 },
  { id: "skills", selector: "#skills", label: "SKILLS", x: 78, y: 17 },
  { id: "projects", selector: "#projects", label: "PROJECTS", x: 70, y: 51 },
  { id: "contact", selector: "#contact", label: "CONTACT", x: 54, y: 85 },
];

const TOTAL_DOTS = 11;

export default function SectionTracker() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [vibrating, setVibrating] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const marker = window.innerHeight * 0.38;
      let current = 0;

      SECTIONS.forEach((sec, idx) => {
        const el = document.querySelector(sec.selector);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) current = idx;
      });

      setActiveIndex((prev) => {
        if (prev !== current) {
          setVibrating(true);
          window.setTimeout(() => setVibrating(false), 280);
        }
        return current;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const progress = activeIndex / (SECTIONS.length - 1);
  const knobAngle = -135 + progress * 270;
  const litDots = Math.round(progress * (TOTAL_DOTS - 1));

  const jumpTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const cycleNext = () => {
    const next = (activeIndex + 1) % SECTIONS.length;
    jumpTo(SECTIONS[next].selector);
  };

  return (
    <div className={`knob-tracker ${vibrating ? "is-vibrating" : ""}`}>
      <div className="knob-dial-wrap">
        <div className="knob-arc" aria-hidden="true">
          {Array.from({ length: TOTAL_DOTS }).map((_, i) => {
            const angle = -135 + (i / (TOTAL_DOTS - 1)) * 270;
            return (
              <span
                key={i}
                className={`knob-dot ${i <= litDots ? "is-lit" : ""}`}
                style={{ transform: `rotate(${angle}deg) translateY(-43px)` }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={cycleNext}
          className="knob-button"
          aria-label={`Current section: ${SECTIONS[activeIndex].label}`}
        >
          <span
            className="knob-cap"
            style={{ transform: `rotate(${knobAngle}deg)` }}
          >
            <span className="knob-pointer" />
          </span>
        </button>

        <div className="knob-ring-cards" aria-label="Section navigation">
          {SECTIONS.map((sec, idx) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.selector)}
              className={`knob-ring-card ${idx === activeIndex ? "is-active" : ""}`}
              style={{
                transform: `translate(${sec.x}px, ${sec.y}px) translateY(-50%)`,
              }}
            >
              {sec.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
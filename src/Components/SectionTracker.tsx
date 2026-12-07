import { useEffect, useState } from "react";

const INDEX_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "hackathons", label: "Hackathons" },
  { id: "activity", label: "Activity" },
  { id: "open-source", label: "Open Source" },
  { id: "skills", label: "Skills" },
  { id: "blogs", label: "Blogs" },
];

export default function SectionTracker() {
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.32;
      let current = "home";

      for (const item of INDEX_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (id: string) => {
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <aside className="side-index" aria-label="Page Index">
      <div className="side-index-title">INDEX</div>
      <ul className="side-index-list">
        {INDEX_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id} className="side-index-item">
              <button
                type="button"
                className={`side-index-link ${isActive ? "is-active" : ""}`}
                onClick={() => handleNavigate(item.id)}
              >
                <span className="side-index-dash" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
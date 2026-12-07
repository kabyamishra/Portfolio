import { useEffect, useState } from "react";

const INDEX_ITEMS = [
  { id: "home", label: "Home" },
  { id: "profile", label: "Profile" },
  { id: "about", label: "About" },
  { id: "activity", label: "Activity" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
  { id: "quotes", label: "Quotes" },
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
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: "smooth" });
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
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import nmLogo from "../assets/nm-logo.png"; // adjust extension (.png or .jpg) if needed

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("theme");
    return saved === "light" ? "light" : "dark";
  });

  const creatureRef = useRef<SVGSVGElement | null>(null);
  const githubUrl = "https://github.com/kabyamishra";
  const linkedinUrl = "https://www.linkedin.com/in/kabya-mishra-634016382/";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = creatureRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(2.6, Math.hypot(dx, dy) / 36);
      setPupil({
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <header className="navbar">
      <div className="nav-inner">
        <a href="#home" className="logo" aria-label="Naman Mishra">
          <span className="logo-wrap">
            <img src={nmLogo} alt="NM Logo" className="navbar-logo-img" />
            <svg
              ref={creatureRef}
              className="logo-creature"
              viewBox="0 0 80 68"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="catGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef1830" />
                  <stop offset="100%" stopColor="#ff4d6d" />
                </linearGradient>
                <linearGradient id="pupilGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d90429" />
                  <stop offset="100%" stopColor="#ff4d6d" />
                </linearGradient>
              </defs>

              <path
                d="M17 30 L18 11 C18 7 22 6 25 9 L36 22 C40 21 44 21 48 22 L59 13 C62 11 66 13 65 17 L63 32 C67 36 68 42 66 48 C63 56 54 60 41 60 C27 60 17 55 14 46 C12 40 13 34 17 30 Z"
                fill="url(#catGrad)"
              />

              <circle cx="17.5" cy="18.5" r="2.2" fill="var(--nav-bg)" />
              <circle cx="17.2" cy="23.2" r="2" fill="var(--nav-bg)" />

              <circle cx="30" cy="43" r="10.5" fill="#ffffff" />
              <circle cx="52" cy="43" r="10.5" fill="#ffffff" />

              <ellipse
                cx={30 + pupil.x}
                cy={43 + pupil.y}
                rx="3.8"
                ry="6"
                fill="url(#pupilGrad)"
              />
              <ellipse
                cx={52 + pupil.x}
                cy={43 + pupil.y}
                rx="3.8"
                ry="6"
                fill="url(#pupilGrad)"
              />

              <line x1="7" y1="45" x2="12" y2="44" stroke="#f01e3c" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="5" y1="53" x2="12" y2="49" stroke="#f01e3c" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="68" y1="44" x2="73" y2="46" stroke="#f01e3c" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="67" y1="50" x2="74" y2="54" stroke="#f01e3c" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
          </span>
        </a>

        <div className="nav-actions">
          <button
            type="button"
            className={`theme-switch ${theme === "light" ? "is-light" : ""}`}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <span className="theme-switch-track">
              <svg className="sky-clouds" viewBox="0 0 60 28" fill="none" aria-hidden="true">
                <circle cx="44" cy="14" r="9" fill="#d8eeff" />
                <circle cx="53" cy="17" r="8" fill="#d8eeff" />
                <circle cx="35" cy="24" r="7" fill="#e5f2fb" />
                <circle cx="47" cy="22" r="9" fill="#f5fbff" />
                <circle cx="56" cy="24" r="7" fill="#e0f0f8" />
                <circle cx="24" cy="26" r="6" fill="#d8eeff" />
              </svg>

              <svg className="sky-stars" viewBox="0 0 60 28" fill="none" aria-hidden="true">
                <circle cx="12" cy="9" r="1.2" fill="#ffffff" />
                <circle cx="20" cy="18" r="1" fill="#e2e8f0" />
                <circle cx="26" cy="8" r="1.4" fill="#ffffff" />
                <circle cx="15" cy="21" r="0.9" fill="#cbd5e1" />
              </svg>

              <span className="theme-switch-thumb">
                <svg className="thumb-sun" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 1.5L13.9 5.1L17.9 3.6L17.5 7.7L21.5 8.8L19.1 12L21.5 15.2L17.5 16.3L17.9 20.4L13.9 18.9L12 22.5L10.1 18.9L6.1 20.4L6.5 16.3L2.5 15.2L4.9 12L2.5 8.8L6.5 7.7L6.1 3.6L10.1 5.1L12 1.5Z"
                    fill="#ff9800"
                  />
                  <circle cx="12" cy="12" r="5.5" fill="#ffe135" />
                </svg>

                <svg className="thumb-moon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z"
                    fill="#f8fafc"
                  />
                </svg>
              </span>
            </span>
          </button>

          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="nav-social"
            aria-label="GitHub"
          >
            <FaGithub size={19} />
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="nav-social"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={19} />
          </a>

          <button
            type="button"
            className={`mobile-menu-btn ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className="bar bar-1" />
            <span className="bar bar-2" />
            <span className="bar bar-3" />
          </button>
        </div>

        <nav
          className={`mobile-dropdown ${menuOpen ? "is-open" : ""}`}
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
        >
          <div className="mobile-dropdown-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mobile-dropdown-divider" />

          <div className="mobile-dropdown-socials">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <FaGithub size={16} />
              <span>GitHub</span>
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <FaLinkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
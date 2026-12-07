import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import kmLogo from "../assets/km-logo.png";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("theme");
    return saved === "light" ? "light" : "dark";
  });

  const githubUrl = "https://github.com/kabyamishra";
  const linkedinUrl = "https://www.linkedin.com/in/kabya-mishra-634016382/";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <header className="navbar">
      <div className="nav-inner">
        <a href="#home" className="logo" aria-label="Kabya Mishra">
          <span className="logo-wrap">
            <span className="logo-red-tag" aria-hidden="true">
              KM
            </span>
            <img src={kmLogo} alt="KM Logo" className="navbar-logo-img" />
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
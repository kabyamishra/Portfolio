import { useState } from "react";
import { Sun, Moon } from "lucide-react";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  logoSrc: string;
}

export default function Navbar({ theme, onToggleTheme, logoSrc }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isLight = theme === "light";

  return (
    <header className="navbar">
      <nav className="nav-inner" aria-label="Primary Navigation">
        <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-wrap">
            <img src={logoSrc} alt="KM Logo" className="navbar-logo-img" />
          </span>
        </a>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-icon-btn"
            onClick={onToggleTheme}
            aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
            title={isLight ? "Dark mode" : "Light mode"}
          >
            {isLight ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <a href="#projects" className="nav-link-item">
            Projects
          </a>
          <a href="#contact" className="nav-link-item">
            Contact
          </a>

          <button
            type="button"
            className={`mobile-menu-btn ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            <span className="bar bar-1" />
            <span className="bar bar-2" />
            <span className="bar bar-3" />
          </button>
        </div>

        <div className={`mobile-dropdown ${menuOpen ? "is-open" : ""}`}>
          <div className="mobile-dropdown-links" onClick={() => setMenuOpen(false)}>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="mobile-dropdown-divider" />
          <div className="mobile-dropdown-socials" onClick={() => setMenuOpen(false)}>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="#contact">Email</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
import { useState, type MouseEvent } from "react";
import { Sun, Moon } from "lucide-react";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: (e: MouseEvent<HTMLButtonElement>) => void;
  logoSrc: string;
}

function GitHubLogo({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.02c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.72 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.18 1.19a11.1 11.1 0 0 1 5.79 0c2.21-1.5 3.18-1.19 3.18-1.19.63 1.6.23 2.78.11 3.07.74.81 1.19 1.85 1.19 3.11 0 4.45-2.71 5.42-5.29 5.71.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInLogo({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-2.86-1.53-4.19-3.56-4.19-1.64 0-2.38.9-2.79 1.53V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.88-1.35 1.9-1.35 1.34 0 1.88 1.02 1.88 2.52V19.5h3.38v-6.48h-.84Z" />
    </svg>
  );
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

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="nav-social"
            aria-label="GitHub"
            title="GitHub"
          >
            <GitHubLogo size={16} />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="nav-social"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <LinkedInLogo size={16} />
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
              <GitHubLogo size={13} />
              <span>GitHub</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <LinkedInLogo size={13} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
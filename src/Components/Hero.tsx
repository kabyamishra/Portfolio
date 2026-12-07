import { useState } from "react";
import { ArrowDown, ArrowUpRight, RefreshCw } from "lucide-react";
import profilePhoto from "../assets/profile.jpg";
import backPhoto from "../assets/profile-back.jpg";
import FloatingMotion from "./FloatingMotion";

export default function Hero() {
  const [flipped, setFlipped] = useState(false);

  return (
    <section className="hero" id="home">
      <div className="hero-art">
        <FloatingMotion />

        <div className="art-top">
          <span>PERSONAL PORTFOLIO</span>
        </div>

        <div className="art-bottom">
          <span>01 / DEVELOPER</span>
        </div>
      </div>

      <div className="hero-intro">
        <button
          type="button"
          className={`avatar avatar-flip ${flipped ? "flipped" : ""}`}
          onClick={() => setFlipped((previous) => !previous)}
          aria-label="Flip profile picture"
          aria-pressed={flipped}
        >
          <span className="avatar-stage">
            <span className="avatar-inner">
              <span className="avatar-face avatar-front">
                <img src={profilePhoto} alt="Naman Mishra" />
                <span className="avatar-stamp-label">
                  <span className="stamp-mark">✦</span>
                  <span className="stamp-title">NAMAN</span>
                </span>
              </span>

              <span className="avatar-face avatar-back">
                <img src={backPhoto} alt="Alternate profile picture" />
                <span className="avatar-stamp-label">
                  <span className="stamp-mark">✦</span>
                  <span className="stamp-title">KABYA</span>
                </span>
              </span>
            </span>
          </span>

          <span className="avatar-flip-badge" aria-hidden="true">
            <RefreshCw size={10} className="avatar-flip-icon" />
            <span>FLIP</span>
          </span>
        </button>

        <div className="hero-text">
          <div className="hero-name">
            <span className="hero-name-text">Kabya Mishra</span>
          </div>

          <p>Building things with code. Exploring what's possible.</p>

          <div className="hero-tags">
            <span>Developer</span>
            <span>Problem Solver</span>
            <span>Tech Enthusiast</span>
          </div>
        </div>

        <a href="#about" className="hero-scroll">
          <ArrowDown size={20} />
        </a>
      </div>

      <div className="hero-status">
        <span className="status-dot" />
        Open to opportunities

        <a href="#contact">
          Let's connect <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}
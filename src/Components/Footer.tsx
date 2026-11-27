import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-copy">
        © {new Date().getFullYear()} · Built with <span className="footer-heart">💗</span> By Naman Mishra
      </p>

      <div className="footer-meta">
        <a href="#home" className="footer-top-link">
          Top <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  );
}
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa6";

const TELEGRAM_USERNAME = "YOUR_TELEGRAM_USERNAME";
const GITHUB = "https://github.com/kabyamishra";
const LINKEDIN = "https://www.linkedin.com/in/kabya-mishra-634016382/";

const channels = [
  {
    name: "Telegram",
    note: "Message me directly",
    href: `https://t.me/${TELEGRAM_USERNAME}`,
    Icon: FaTelegram,
  },
  {
    name: "GitHub",
    note: "Browse my code and projects",
    href: GITHUB,
    Icon: FaGithub,
  },
  {
    name: "LinkedIn",
    note: "Let's connect professionally",
    href: LINKEDIN,
    Icon: FaLinkedin,
  },
];

export default function Contact() {
  return (
    <section className="content-section contact-section" id="contact">
      <div className="contact-grid">
        <div className="contact-info">
          <span className="eyebrow">GET IN TOUCH / 06</span>

          <h2>
            Have an idea?
            <br />
            Let's talk.
          </h2>

          <p>
            Interested in projects, technology, collaborations or just having a
            conversation? Reach out on any of these.
          </p>
        </div>

        <div className="contact-channels">
          {channels.map(({ name, note, href, Icon }) => (
            <a
              key={name}
              className="contact-row"
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              <Icon size={20} />
              <div className="contact-row-text">
                <span className="contact-row-title">{name}</span>
                <span className="contact-row-sub">{note}</span>
              </div>
              <span className="contact-row-end">
                <ArrowUpRight size={16} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
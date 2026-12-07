import type { ReactNode } from "react";

interface SkillItem {
  label: string;
  image: ReactNode;
}

interface SkillGroup {
  title: string;
  direction: "left" | "right";
  items: SkillItem[];
}

function SkillImg({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      width={15}
      height={15}
      className="skill-item-img"
      loading="lazy"
    />
  );
}

const iconDataUrl = (svg: string) =>
  `data:image/svg+xml,${encodeURIComponent(svg)}`;

const ICONS = {
  react: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#61dafb" stroke-width="1.8"><circle cx="12" cy="12" r="2.2" fill="#61dafb"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/></svg>`
  ),
  nextjs: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#e4e4e7" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M8.5 15.5V8.5l7 7V8.5"/></svg>`
  ),
  ts: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178c6"/><path fill="#fff" d="M11.2 11.4H9.1v6.4H7.3v-6.4H5.2V9.9h6v1.5zm5.8 2.8c0 2.3-1.4 3.8-3.5 3.8-1.3 0-2.3-.5-2.8-1.3l1.1-1.1c.3.5.9.9 1.7.9 1 0 1.7-.6 1.7-1.6 0-.9-.6-1.4-1.8-1.8-1.4-.4-2.3-1.1-2.3-2.5 0-1.6 1.2-2.7 3-2.7 1.1 0 2.1.4 2.6 1.1l-1 1.1c-.4-.5-1-.8-1.6-.8-.8 0-1.3.4-1.3 1 0 .7.5 1.1 1.7 1.5 1.5.5 2.4 1.2 2.4 2.4z"/></svg>`
  ),
  tailwind: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#38bdf8"><path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.34C13.38 11.24 14.52 12.5 17 12.5c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.34C15.62 7.76 14.48 6.5 12 6.5zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.34.98.9 2.12 2.16 4.6 2.16 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.34-.98-.9-2.12-2.16-4.6-2.16z"/></svg>`
  ),
  web: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="1.8"><path d="M4 4h16l-1.5 14.5L12 20.5l-6.5-2L4 4z"/><path d="M15.5 8.5H8.5l.3 3.5h6.4l-.4 4.2-2.8.8-2.8-.8-.2-2"/></svg>`
  ),
  node: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="1.8"><path d="M12 2.5 20.5 7.4v9.8L12 22l-8.5-4.8V7.4L12 2.5Z"/><path d="M9.5 15.5v-6l5 6v-6"/></svg>`
  ),
  express: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m7 9 3 3-3 3M12 15h5"/></svg>`
  ),
  postgres: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8"><ellipse cx="12" cy="6.5" rx="7.5" ry="3"/><path d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11"/><path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"/></svg>`
  ),
  prisma: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="1.8"><path d="M12.8 3.2 20 15.6c.3.5.1 1.2-.4 1.5l-6.8 3.8c-.4.2-1 .2-1.4 0l-6-3.4c-.5-.3-.7-.9-.4-1.5L11.2 3.2c.3-.5 1.3-.5 1.6 0Z"/><path d="m11.8 4.2 1.7 16.4"/></svg>`
  ),
  mongo: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.8"><path d="M12 3c4.2 4.3 6 8.3 6 11.5a6 6 0 0 1-12 0C6 11.3 7.8 7.3 12 3Z"/><path d="M12 8v13"/></svg>`
  ),
  git: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#fb7185" stroke-width="1.8"><circle cx="7" cy="6.5" r="2"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="12" r="2"/><path d="M7 8.5v7M9 17.5h4a4 4 0 0 0 4-4v0"/></svg>`
  ),
  docker: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.8"><path d="M3 13.5h17.5c.4 3.5-2.5 6.5-6.5 6.5H9.5c-4 0-6.5-2.6-6.5-6.5Z"/><path d="M6.5 13.5V10h3v3.5M10.5 13.5V8h3v5.5M14.5 13.5V10h3v3.5"/></svg>`
  ),
  vite: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="1.8"><path d="m3.5 5.5 8.5 15 8.5-15-8.5 2.5-8.5-2.5Z"/><path d="M12 8v12.5"/></svg>`
  ),
  python: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="1.8"><rect x="5" y="3" width="10" height="8" rx="3"/><rect x="9" y="13" width="10" height="8" rx="3"/><circle cx="8" cy="5.5" r="0.9" fill="#fbbf24"/><circle cx="16" cy="18.5" r="0.9" fill="#fbbf24"/></svg>`
  ),
  api: iconDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="1.8"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>`
  ),
};

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "FRONTEND & UI",
    direction: "left",
    items: [
      { label: "React", image: <SkillImg src={ICONS.react} alt="React" /> },
      { label: "Next.js", image: <SkillImg src={ICONS.nextjs} alt="Next.js" /> },
      { label: "TypeScript", image: <SkillImg src={ICONS.ts} alt="TypeScript" /> },
      { label: "Tailwind CSS", image: <SkillImg src={ICONS.tailwind} alt="Tailwind CSS" /> },
      { label: "HTML5 & CSS3", image: <SkillImg src={ICONS.web} alt="HTML5 & CSS3" /> },
    ],
  },
  {
    title: "BACKEND & DATABASE",
    direction: "right",
    items: [
      { label: "Node.js", image: <SkillImg src={ICONS.node} alt="Node.js" /> },
      { label: "Express.js", image: <SkillImg src={ICONS.express} alt="Express.js" /> },
      { label: "PostgreSQL", image: <SkillImg src={ICONS.postgres} alt="PostgreSQL" /> },
      { label: "Prisma", image: <SkillImg src={ICONS.prisma} alt="Prisma" /> },
      { label: "MongoDB", image: <SkillImg src={ICONS.mongo} alt="MongoDB" /> },
    ],
  },
  {
    title: "TOOLS & AUTOMATION",
    direction: "left",
    items: [
      { label: "Git & GitHub", image: <SkillImg src={ICONS.git} alt="Git & GitHub" /> },
      { label: "Docker", image: <SkillImg src={ICONS.docker} alt="Docker" /> },
      { label: "Vite", image: <SkillImg src={ICONS.vite} alt="Vite" /> },
      { label: "Python", image: <SkillImg src={ICONS.python} alt="Python" /> },
      { label: "REST & AI APIs", image: <SkillImg src={ICONS.api} alt="REST & AI APIs" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="content-section" data-reveal="shown">
      <span className="eyebrow">TOOLKIT</span>
      <h2>SKILLS</h2>

      <div className="skills-categories">
        {SKILL_GROUPS.map((group) => {
          const loopedItems = [...group.items, ...group.items];
          return (
            <div key={group.title} className="skill-category">
              <h3>{group.title}</h3>
              <div className="skill-belt-viewport">
                <div className={`skill-belt-track is-${group.direction}`}>
                  {loopedItems.map((skill, index) => (
                    <span
                      key={`${group.title}-${skill.label}-${index}`}
                      className="skill-banner-card"
                    >
                      <span className="skill-banner-logo" aria-hidden="true">
                        {skill.image}
                      </span>
                      <span className="skill-banner-label">{skill.label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
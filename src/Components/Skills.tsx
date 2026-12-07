import {
  Atom,
  Layers,
  FileCode2,
  Wind,
  Code2,
  Server,
  Terminal,
  Database,
  GitBranch,
  Container,
  Zap,
  Braces,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";

interface SkillItem {
  label: string;
  icon: ReactNode;
}

interface SkillGroup {
  title: string;
  direction: "left" | "right";
  items: SkillItem[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "FRONTEND & UI",
    direction: "left",
    items: [
      { label: "React", icon: <Atom size={14} /> },
      { label: "Next.js", icon: <Layers size={14} /> },
      { label: "TypeScript", icon: <FileCode2 size={14} /> },
      { label: "Tailwind CSS", icon: <Wind size={14} /> },
      { label: "HTML5 & CSS3", icon: <Code2 size={14} /> },
    ],
  },
  {
    title: "BACKEND & DATABASE",
    direction: "right",
    items: [
      { label: "Node.js", icon: <Server size={14} /> },
      { label: "Express.js", icon: <Terminal size={14} /> },
      { label: "PostgreSQL", icon: <Database size={14} /> },
      { label: "Prisma", icon: <Braces size={14} /> },
      { label: "MongoDB", icon: <Database size={14} /> },
    ],
  },
  {
    title: "TOOLS & AUTOMATION",
    direction: "left",
    items: [
      { label: "Git & GitHub", icon: <GitBranch size={14} /> },
      { label: "Docker", icon: <Container size={14} /> },
      { label: "Vite", icon: <Zap size={14} /> },
      { label: "Python", icon: <Terminal size={14} /> },
      { label: "REST & AI APIs", icon: <Sparkles size={14} /> },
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
                        {skill.icon}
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

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaJava,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
} from "react-icons/fa6";

import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiVite,
} from "react-icons/si";

const categories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "Java", icon: FaJava, color: "#ED8B00" },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#FFFFFF" },
      { name: "Docker", icon: FaDocker, color: "#2496ED" },
      { name: "Vite", icon: SiVite, color: "#BD34FE" },
    ],
  },
];

export default function Skills() {
  return (
    <section className="content-section skills-section" id="skills">

      <span className="eyebrow">04 / MY TOOLKIT</span>
      <h2>Technologies I use</h2>

      <div className="skills-categories">
        {categories.map((category) => (
          <div className="skill-category" key={category.title}>
            <h3>{category.title}</h3>

            <div className="skill-list">
              {category.skills.map(({ name, icon: Icon, color }) => (
                <div className="skill-tag" key={name}>
                  <Icon
                    className="skill-tag-icon"
                    style={{ color }}
                  />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

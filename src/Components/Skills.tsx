const SKILL_GROUPS = [
  {
    title: "FRONTEND & UI",
    direction: "left" as const,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    title: "BACKEND & DATABASE",
    direction: "right" as const,
    items: ["Node.js", "Express.js", "PostgreSQL", "Prisma", "MongoDB"],
  },
  {
    title: "TOOLS & AUTOMATION",
    direction: "left" as const,
    items: ["Git & GitHub", "Docker", "Vite", "Python", "REST & AI APIs"],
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
                <div
                  className={`skill-belt-track is-${group.direction}`}
                >
                  {loopedItems.map((skill, index) => (
                    <span key={`${group.title}-${skill}-${index}`} className="skill-banner-card">
                      <span className="skill-banner-tag">BANNER</span>
                      <span className="skill-banner-label">{skill}</span>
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
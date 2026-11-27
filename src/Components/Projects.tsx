
import { FaGithub } from "react-icons/fa6";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Salon Appointment System",
    description:
      "A salon appointment booking platform with user authentication, service selection and appointment management.",
    technologies: ["Next.js", "React", "MongoDB", "Clerk"],
    github: "https://github.com/YOUR_USERNAME/salon-appointment",
    live: "https://YOUR_LIVE_WEBSITE.com",
  },
  {
    number: "02",
    name: "LeetCode Clone",
    description:
      "A coding platform project focused on problem-solving, authentication and database integration.",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    github: "https://github.com/YOUR_USERNAME/leetcode-clone",
    live: "https://YOUR_LIVE_WEBSITE.com",
  },
];

export default function Projects() {
  return (
    <section className="content-section projects-section" id="projects">

      <span className="eyebrow">05 / SELECTED WORK</span>
      <h2>Projects</h2>

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            <span className="project-number">
              {project.number}
            </span>

            <div className="project-details">
              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-actions">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} source code on GitHub`}
                  title="View source code"
                >
                  <FaGithub size={17} />
                  <span>Source code</span>
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${project.name} live website`}
                  title="View live website"
                >
                  <ExternalLink size={16} />
                  <span>Live demo</span>
                </a>

              </div>
            </div>

          </article>
        ))}
      </div>

    </section>
  );
}

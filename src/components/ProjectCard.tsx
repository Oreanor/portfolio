import Link from "next/link";
import type { Project } from "@/types/project";
import { ProjectCover } from "./ProjectMedia";
import { Arrow } from "./Arrow";
import { copy, localPath, type Locale } from "@/lib/i18n";

export function ProjectCard({ project, index, locale }: { project: Project; index: number; locale: Locale }) {
  return (
    <article className="project-card" data-category={project.category}>
      <Link href={localPath(locale, `/projects/${project.slug}`)} className="project-card-link" aria-labelledby={`title-${project.slug}`}>
        <ProjectCover project={project} locale={locale} number={String(index + 1).padStart(2, "0")} />
        <div className="card-copy">
          <div className="card-heading"><h3 id={`title-${project.slug}`}>{project.name}</h3><span className="arrow-box"><Arrow diagonal /></span></div>
          <p className="card-tagline">{project.tagline}</p>
          <ul className="tech-tags" aria-label={copy[locale].technologies}>{project.tech.slice(0, 3).map((tech) => <li key={tech}>{tech}</li>)}</ul>
        </div>
      </Link>
      {project.links.length > 0 && (
        <div className="card-links">
          {project.links.map((link) => (
            <a key={link.url} className="card-link" href={link.url} target="_blank" rel="noopener noreferrer">
              {link.url.includes("github.com") ? copy[locale].repository : project.category === "games" ? copy[locale].play : copy[locale].live} <Arrow diagonal />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

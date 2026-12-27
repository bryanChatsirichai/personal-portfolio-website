import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { ProjectItem } from "@/types/portfolio";
import { ExternalLink } from "./ExternalLink";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectList.module.scss";
import { ProjectScroller } from "./ProjectScroller";

interface ProjectListProps {
  items: ProjectItem[];
  maintenanceNotice?: string;
  githubUrl: string;
}

export function ProjectList({
  items,
  maintenanceNotice,
  githubUrl,
}: ProjectListProps) {
  const notice = maintenanceNotice?.trim();
  const allReposUrl = `${githubUrl}?tab=repositories`;

  let content;
  if (notice) {
    content = (
      <div className={styles.message} role="status">
        <p className={styles.messageText}>{notice}</p>
        <ExternalLink href={githubUrl}>View my GitHub</ExternalLink>
      </div>
    );
  } else if (items.length === 0) {
    content = (
      <div className={styles.message}>
        <p className={styles.messageText}>
          No projects are pinned right now, but you can browse all my work on
          GitHub.
        </p>
        <ExternalLink href={allReposUrl}>See my repositories</ExternalLink>
      </div>
    );
  } else {
    content = (
      <ProjectScroller
        action={<ExternalLink href={githubUrl}>View my GitHub</ExternalLink>}
      >
        {items.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
        <li className={styles.endCard}>
          <p className={styles.messageText}>
            There’s more on my GitHub.
          </p>
          <ExternalLink href={allReposUrl}>See more repositories</ExternalLink>
        </li>
      </ProjectScroller>
    );
  }

  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="projects-heading"
    >
      <div className={styles.inner}>
        <ScrollReveal>
          <SectionHeading
            id="projects-heading"
            label="03 — Projects"
            title="Selected showcase projects"
            watermark="03"
          />
        </ScrollReveal>
        {content}
      </div>
    </section>
  );
}

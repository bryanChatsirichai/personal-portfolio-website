import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import revealStyles from "@/components/ScrollReveal/ScrollReveal.module.scss";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { ProjectItem } from "@/types/portfolio";
import styles from "./ProjectList.module.scss";

interface ProjectListProps {
  items: ProjectItem[];
}

export function ProjectList({ items }: ProjectListProps) {
  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="projects-heading"
    >
      <div className={styles.inner}>
        <ScrollReveal className={revealStyles.reveal}>
          <SectionHeading
            id="projects-heading"
            label="04 — Projects"
            title="Selected work"
          />
        </ScrollReveal>

        <ul className={styles.list}>
          {items.map((project, index) => (
            <ScrollReveal
              key={project.name}
              className={revealStyles.reveal}
              delay={index * 80}
            >
              <li className={styles.item}>
                <div className={styles.index}>
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className={styles.content}>
                  <div className={styles.header}>
                    <h3 className={styles.name}>{project.name}</h3>
                    <div className={styles.links}>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        Live
                        <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        Repo
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                  <p className={styles.description}>{project.description}</p>
                  <ul className={styles.tech}>
                    {project.tech.map((tag) => (
                      <li key={tag} className={styles.tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

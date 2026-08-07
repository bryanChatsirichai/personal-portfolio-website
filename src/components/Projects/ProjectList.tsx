"use client";

import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import type { ProjectItem } from "@/types/portfolio";
import styles from "./ProjectList.module.scss";

interface ProjectRowProps {
  project: ProjectItem;
  index: number;
}

function ProjectRow({ project, index }: ProjectRowProps) {
  const { ref, inView, hasBeenInView } = useInViewOnce<HTMLLIElement>({
    once: false,
    rootMargin: "-25% 0px -25% 0px",
    threshold: 0.4,
  });

  return (
    <li ref={ref} className={styles.item} data-active={inView}>
      <ScrollReveal variant="scaleIn" delay={index * 60}>
        <div className={styles.index}>
          {String(index + 1).padStart(2, "0")}
        </div>
      </ScrollReveal>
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
        <ul className={styles.tech} data-revealed={hasBeenInView}>
          {project.tech.map((tag, tagIndex) => (
            <li
              key={tag}
              className={styles.tag}
              style={{ transitionDelay: `${tagIndex * 60 + 120}ms` }}
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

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
        <ScrollReveal>
          <SectionHeading
            id="projects-heading"
            label="04 — Projects"
            title="Selected work"
            watermark="04"
          />
        </ScrollReveal>

        <ul className={styles.list}>
          {items.map((project, index) => (
            <ProjectRow key={project.name} project={project} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}

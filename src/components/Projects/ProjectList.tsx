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
  const liveUrl = project.url?.trim();
  const repoUrl = project.repo?.trim();
  const hasLinks = Boolean(liveUrl || repoUrl);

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
          {hasLinks && (
            <div className={styles.links}>
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Live
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Repo
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          )}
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
  maintenanceNotice?: string;
  githubUrl?: string;
}

function GitHubLink({ href, className }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      View my GitHub
      <span aria-hidden="true">↗</span>
    </a>
  );
}

export function ProjectList({
  items,
  maintenanceNotice,
  githubUrl,
}: ProjectListProps) {
  const showMaintenanceNotice = Boolean(maintenanceNotice?.trim());
  const github = githubUrl?.trim();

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

        {github && !showMaintenanceNotice && (
          <ScrollReveal delay={60} className={styles.githubIntro}>
            <GitHubLink href={github} className={styles.githubLink} />
          </ScrollReveal>
        )}

        <div
          className={`${styles.listWrap} ${
            showMaintenanceNotice ? styles.listWrapMaintenance : ""
          }`}
        >
          <ul
            className={styles.list}
            aria-hidden={showMaintenanceNotice || undefined}
          >
            {items.map((project, index) => (
              <ProjectRow key={project.name} project={project} index={index} />
            ))}
          </ul>

          {showMaintenanceNotice && (
            <div
              className={styles.maintenanceOverlay}
              role="status"
              aria-live="polite"
            >
              <div className={styles.maintenanceNotice}>
                <p className={styles.maintenanceLabel}>Notice</p>
                <p className={styles.maintenanceMessage}>{maintenanceNotice}</p>
                {github && (
                  <GitHubLink href={github} className={styles.githubLink} />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

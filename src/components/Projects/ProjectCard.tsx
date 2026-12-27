"use client";

import { useInView } from "@/hooks/useInView";
import type { ProjectItem } from "@/types/portfolio";
import { explainers } from "./explainers";
import { ExternalLink } from "./ExternalLink";
import styles from "./ProjectList.module.scss";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const { ref, inView } = useInView<HTMLLIElement>({
    once: false,
    rootMargin: "-25% 0px -25% 0px",
    threshold: 0.4,
  });
  const Explainer = explainers[project.name];

  return (
    <li ref={ref} className={styles.card}>
      <div>{Explainer && <Explainer playing={inView} />}</div>
      <h3 className={styles.name}>{project.name}</h3>
      <p className={styles.description}>{project.description}</p>
      <div className={styles.links}>
        {project.url && (
          <ExternalLink href={project.url}>Open the site</ExternalLink>
        )}
        <ExternalLink href={project.repo}>View the code</ExternalLink>
      </div>
    </li>
  );
}

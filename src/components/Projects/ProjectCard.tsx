"use client";

import { useInViewOnce } from "@/hooks/useInViewOnce";
import type { ProjectItem } from "@/types/portfolio";
import { explainers } from "./explainers";
import { ExternalLink } from "./ExternalLink";
import styles from "./ProjectList.module.scss";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const { ref, inView } = useInViewOnce<HTMLLIElement>({
    once: false,
    rootMargin: "-25% 0px -25% 0px",
    threshold: 0.4,
  });
  const liveUrl = project.url?.trim();
  const repoUrl = project.repo?.trim();
  const Explainer = project.explainer ? explainers[project.name] : undefined;

  return (
    <li ref={ref} className={styles.card}>
      <div>{Explainer && <Explainer playing={inView} />}</div>
      <h3 className={styles.name}>{project.name}</h3>
      <p className={styles.description}>{project.description}</p>
      <p className={styles.tech}>{project.tech.join(", ")}</p>
      <div className={styles.links}>
        {liveUrl && <ExternalLink href={liveUrl}>Open the site</ExternalLink>}
        {repoUrl && <ExternalLink href={repoUrl}>View the code</ExternalLink>}
      </div>
    </li>
  );
}

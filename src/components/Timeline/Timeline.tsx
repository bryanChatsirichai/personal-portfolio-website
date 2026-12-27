"use client";

import { useInView } from "@/hooks/useInView";
import type { EmploymentItem } from "@/types/portfolio";
import styles from "./Timeline.module.scss";

function TimelineItem({ item }: { item: EmploymentItem }) {
  const { ref, inView } = useInView<HTMLLIElement>({
    rootMargin: "-20% 0px -25% 0px",
  });

  return (
    <li ref={ref} className={styles.item} data-revealed={inView}>
      <p className={styles.period}>{item.period}</p>
      <div className={styles.content}>
        <h3 className={styles.title}>{item.company}</h3>
        <p className={styles.subtitle}>{item.role}</p>
        <p className={styles.description}>{item.summary}</p>
      </div>
    </li>
  );
}

export function Timeline({ items }: { items: EmploymentItem[] }) {
  return (
    <ol>
      {items.map((item) => (
        <TimelineItem key={`${item.period}-${item.company}`} item={item} />
      ))}
    </ol>
  );
}

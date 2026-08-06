import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import revealStyles from "@/components/ScrollReveal/ScrollReveal.module.scss";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { Timeline } from "@/components/Timeline/Timeline";
import type { EmploymentItem } from "@/types/portfolio";
import styles from "./Employment.module.scss";

interface EmploymentProps {
  items: EmploymentItem[];
}

export function Employment({ items }: EmploymentProps) {
  const entries = items.map((item) => ({
    period: item.period,
    title: item.company,
    subtitle: item.role,
    description: item.summary,
  }));

  return (
    <section
      id="work"
      className={styles.section}
      aria-labelledby="work-heading"
    >
      <div className={styles.inner}>
        <ScrollReveal className={revealStyles.reveal}>
          <SectionHeading
            id="work-heading"
            label="03 — Employment"
            title="Where I've worked"
          />
        </ScrollReveal>

        <ScrollReveal className={revealStyles.reveal} delay={100}>
          <Timeline entries={entries} />
        </ScrollReveal>
      </div>
    </section>
  );
}

import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { Timeline } from "@/components/Timeline/Timeline";
import type { EmploymentItem } from "@/types/portfolio";
import styles from "./Employment.module.scss";

interface EmploymentProps {
  items: EmploymentItem[];
}

export function Employment({ items }: EmploymentProps) {
  return (
    <section
      id="work"
      className={styles.section}
      aria-labelledby="work-heading"
    >
      <div className={styles.inner}>
        <ScrollReveal>
          <SectionHeading
            id="work-heading"
            label="02 — Work"
            title="Where I've worked"
            watermark="02"
          />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <Timeline items={items} />
        </ScrollReveal>
      </div>
    </section>
  );
}

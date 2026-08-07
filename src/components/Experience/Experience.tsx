import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { Timeline } from "@/components/Timeline/Timeline";
import type { ExperienceItem } from "@/types/portfolio";
import styles from "./Experience.module.scss";

interface ExperienceProps {
  items: ExperienceItem[];
}

export function Experience({ items }: ExperienceProps) {
  const entries = items.map((item) => ({
    period: item.period,
    title: item.title,
    description: item.description,
    highlights: item.highlights,
  }));

  return (
    <section
      id="experience"
      className={styles.section}
      aria-labelledby="experience-heading"
    >
      <div className={styles.inner}>
        <ScrollReveal>
          <SectionHeading
            id="experience-heading"
            label="02 — Experience"
            title="What I've built"
            watermark="02"
          />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <Timeline entries={entries} variant="experience" />
        </ScrollReveal>
      </div>
    </section>
  );
}

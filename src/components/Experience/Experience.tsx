import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import revealStyles from "@/components/ScrollReveal/ScrollReveal.module.scss";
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
        <ScrollReveal className={revealStyles.reveal}>
          <SectionHeading
            id="experience-heading"
            label="02 — Experience"
            title="What I've built"
          />
        </ScrollReveal>

        <ScrollReveal className={revealStyles.reveal} delay={100}>
          <Timeline entries={entries} />
        </ScrollReveal>
      </div>
    </section>
  );
}

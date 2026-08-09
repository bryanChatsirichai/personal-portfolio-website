import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { SkillGroup } from "@/types/portfolio";
import styles from "./Skills.module.scss";

interface SkillsProps {
  items: SkillGroup[];
}

export function Skills({ items }: SkillsProps) {
  return (
    <section
      id="skills"
      className={styles.section}
      aria-labelledby="skills-heading"
    >
      <div className={styles.inner}>
        <ScrollReveal>
          <SectionHeading
            id="skills-heading"
            label="04 — Skills"
            title="Tools & technologies"
            watermark="04"
          />
        </ScrollReveal>

        <ul className={styles.grid}>
          {items.map((group, index) => (
            <li key={group.category}>
              <ScrollReveal delay={80 + index * 60}>
                <div className={styles.group}>
                  <h3 className={styles.category}>{group.category}</h3>
                  <ul className={styles.items}>
                    {group.items.map((item) => (
                      <li key={item} className={styles.item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

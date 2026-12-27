import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { SkillGroup, SkillItem } from "@/types/portfolio";
import styles from "./Skills.module.scss";

interface SkillsProps {
  items: SkillGroup[];
}

function skillIconUrl(slug: string) {
  return `https://cdn.simpleicons.org/${slug}`;
}

function SkillChip({ item }: { item: SkillItem }) {
  if (item.detail) {
    return (
      <li className={styles.languageItem}>
        <span className={styles.languageName}>{item.name}</span>
        <span className={styles.languageDetail}>{item.detail}</span>
      </li>
    );
  }

  return (
    <li className={styles.item}>
      {item.icon && (
        // eslint-disable-next-line @next/next/no-img-element -- small SVGs from a CDN gain nothing from next/image
        <img
          src={skillIconUrl(item.icon)}
          alt=""
          width={18}
          height={18}
          className={styles.icon}
          loading="lazy"
          decoding="async"
        />
      )}
      <span>{item.name}</span>
    </li>
  );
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
                  <ul
                    className={
                      group.items.some((item) => item.detail)
                        ? styles.languageList
                        : styles.items
                    }
                  >
                    {group.items.map((item) => (
                      <SkillChip key={item.name} item={item} />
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

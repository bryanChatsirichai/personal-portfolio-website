import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import revealStyles from "@/components/ScrollReveal/ScrollReveal.module.scss";
import styles from "./Hero.module.scss";

interface HeroProps {
  name: string;
  title: string;
  bio: string;
  location: string;
}

export function Hero({ name, title, bio, location }: HeroProps) {
  return (
    <section
      id="bio"
      className={styles.hero}
      aria-labelledby="hero-name"
    >
      <div className={styles.inner}>
        <ScrollReveal className={revealStyles.reveal}>
          <p className={styles.eyebrow}>{title}</p>
        </ScrollReveal>

        <ScrollReveal className={revealStyles.reveal} delay={80}>
          <h1 className={styles.name} id="hero-name">
            {name.split(" ").map((part, i) => (
              <span key={part} className={styles.namePart}>
                {part}
                {i < name.split(" ").length - 1 && " "}
              </span>
            ))}
          </h1>
        </ScrollReveal>

        <ScrollReveal className={revealStyles.reveal} delay={160}>
          <p className={styles.bio}>{bio}</p>
        </ScrollReveal>

        <ScrollReveal className={revealStyles.reveal} delay={240}>
          <p className={styles.location}>
            <span aria-hidden="true">◎</span> {location}
          </p>
        </ScrollReveal>

        <ScrollReveal className={revealStyles.reveal} delay={320}>
          <div className={styles.actions}>
            <a href="#projects" className={styles.primaryCta}>
              View work
            </a>
            <a href="#contact" className={styles.secondaryCta}>
              Contact me
            </a>
          </div>
        </ScrollReveal>
      </div>

      <div className={styles.gridAccent} aria-hidden="true" />
    </section>
  );
}

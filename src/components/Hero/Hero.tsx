import Image from "next/image";
import { BackgroundAmbience } from "@/components/BackgroundAmbience/BackgroundAmbience";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./Hero.module.scss";

interface HeroProps {
  name: string;
  title: string;
  bio: string;
  location: string;
  portrait: string;
  portraitAlt: string;
}

export function Hero({
  name,
  title,
  bio,
  location,
  portrait,
  portraitAlt,
}: HeroProps) {
  const nameParts = name.split(" ");

  return (
    <section
      id="bio"
      className={styles.hero}
      aria-labelledby="hero-name"
    >
      <BackgroundAmbience />
      <div className={styles.gridAccent} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <ScrollReveal>
            <p className={styles.eyebrow}>{title}</p>
          </ScrollReveal>

          <ScrollReveal className={styles.nameReveal} delay={80}>
            <h1 className={styles.name} id="hero-name">
              {nameParts.map((part, i) => (
                <span
                  key={part}
                  className={styles.namePart}
                  style={{ animationDelay: `${i * 100 + 80}ms` }}
                >
                  {part}
                  {i < nameParts.length - 1 && " "}
                </span>
              ))}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <p className={styles.bio}>{bio}</p>
          </ScrollReveal>

          <ScrollReveal delay={240}>
            <p className={styles.location}>
              <span className={styles.locationDot} aria-hidden="true">
                ◎
              </span>{" "}
              {location}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={320}>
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

        <ScrollReveal className={styles.portraitReveal} delay={120}>
          <figure className={styles.portrait}>
            <Image
              src={portrait}
              alt={portraitAlt}
              width={420}
              height={525}
              priority
              className={styles.portraitImage}
            />
          </figure>
        </ScrollReveal>
      </div>
    </section>
  );
}

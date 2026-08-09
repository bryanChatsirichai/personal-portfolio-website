"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Timeline.module.scss";

export interface TimelineEntry {
  period: string;
  title: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
}

export type TimelineVariant = "experience" | "employment";

interface TimelineProps {
  entries: TimelineEntry[];
  variant?: TimelineVariant;
}

export function Timeline({ entries, variant = "experience" }: TimelineProps) {
  const [revealedItems, setRevealedItems] = useState<Set<number>>(new Set());
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    itemRefs.current = itemRefs.current.slice(0, entries.length);

    const observers = entries.map((_, index) => {
      const element = itemRefs.current[index];
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setRevealedItems((prev) => {
              if (prev.has(index)) return prev;
              const next = new Set(prev);
              next.add(index);
              return next;
            });
          }

          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            setActiveIndex(index);
          }
        },
        {
          threshold: [0, 0.35, 0.6],
          rootMargin: "-20% 0px -25% 0px",
        },
      );

      observer.observe(element);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, [entries]);

  return (
    <ol className={`${styles.timeline} ${styles[variant]}`}>
      {entries.map((entry, index) => {
        const isRevealed = revealedItems.has(index);
        const isActive = activeIndex === index;
        const lineDrawn = revealedItems.has(index + 1);

        return (
          <li
            key={`${entry.period}-${entry.title}`}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
            className={styles.item}
            data-revealed={isRevealed}
            data-active={isActive}
          >
            <div className={styles.rail}>
              <time className={styles.period} dateTime={entry.period}>
                {entry.period}
              </time>
              {variant !== "employment" && (
                <>
                  <span
                    className={styles.marker}
                    data-active={isActive}
                    aria-hidden="true"
                  />
                  {index < entries.length - 1 && (
                    <span
                      className={styles.line}
                      data-line-drawn={lineDrawn}
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </div>
            <div className={styles.content}>
              <h3 className={styles.title}>{entry.title}</h3>
              {entry.subtitle && (
                <p className={styles.subtitle}>{entry.subtitle}</p>
              )}
              <p className={styles.description}>{entry.description}</p>
              {entry.highlights && entry.highlights.length > 0 && (
                <ul className={styles.highlights}>
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

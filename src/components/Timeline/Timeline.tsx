import styles from "./Timeline.module.scss";

export interface TimelineEntry {
  period: string;
  title: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
}

interface TimelineProps {
  entries: TimelineEntry[];
}

export function Timeline({ entries }: TimelineProps) {
  return (
    <ol className={styles.timeline}>
      {entries.map((entry, index) => (
        <li key={`${entry.period}-${entry.title}`} className={styles.item}>
          <div className={styles.rail}>
            <time className={styles.period} dateTime={entry.period}>
              {entry.period}
            </time>
            <span className={styles.marker} aria-hidden="true" />
            {index < entries.length - 1 && (
              <span className={styles.line} aria-hidden="true" />
            )}
          </div>
          <div className={styles.content}>
            <h3 className={styles.title}>{entry.title}</h3>
            {entry.subtitle && <p className={styles.subtitle}>{entry.subtitle}</p>}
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
      ))}
    </ol>
  );
}

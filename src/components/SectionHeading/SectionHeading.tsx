import styles from "./SectionHeading.module.scss";

interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
  watermark: string;
}

export function SectionHeading({
  id,
  label,
  title,
  watermark,
}: SectionHeadingProps) {
  return (
    <header className={styles.heading}>
      <span className={styles.watermark} aria-hidden="true">
        {watermark}
      </span>
      <span className={styles.label}>{label}</span>
      <h2 className={styles.title} id={id}>
        {title}
      </h2>
    </header>
  );
}

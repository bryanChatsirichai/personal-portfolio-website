import styles from "./SectionHeading.module.scss";

interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
}

export function SectionHeading({ id, label, title }: SectionHeadingProps) {
  return (
    <header className={styles.heading}>
      <span className={styles.label} id={`${id}-label`}>
        {label}
      </span>
      <h2 className={styles.title} id={id}>
        {title}
      </h2>
    </header>
  );
}

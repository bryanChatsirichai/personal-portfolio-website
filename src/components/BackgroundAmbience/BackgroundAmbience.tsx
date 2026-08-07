import styles from "./BackgroundAmbience.module.scss";

export function BackgroundAmbience() {
  return (
    <div className={styles.ambience} aria-hidden="true">
      <div className={`${styles.blob} ${styles.blobOne}`} />
      <div className={`${styles.blob} ${styles.blobTwo}`} />
      <div className={`${styles.blob} ${styles.blobThree}`} />
    </div>
  );
}

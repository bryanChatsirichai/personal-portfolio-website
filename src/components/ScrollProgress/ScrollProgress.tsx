"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";
import styles from "./ScrollProgress.module.scss";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className={`${styles.track} scroll-progress`} aria-hidden="true">
      <div
        className={styles.fill}
        style={{ transform: `scaleY(${progress})` }}
      />
    </div>
  );
}

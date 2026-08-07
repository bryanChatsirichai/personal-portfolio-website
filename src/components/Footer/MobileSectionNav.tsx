"use client";

import { NAV_ITEMS } from "@/constants/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import styles from "./MobileSectionNav.module.scss";

export function MobileSectionNav() {
  const activeSection = useActiveSection();

  return (
    <nav className={styles.bar} aria-label="Section shortcuts">
      <div className={styles.dock}>
        <ul className={styles.list}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className={styles.item}>
              <a
                href={`#${item.id}`}
                className={`${styles.link} ${
                  activeSection === item.id ? styles.active : ""
                }`}
                aria-current={activeSection === item.id ? "true" : undefined}
              >
                {item.shortLabel}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

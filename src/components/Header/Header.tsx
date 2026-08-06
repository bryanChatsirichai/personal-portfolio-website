"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import styles from "./Header.module.scss";

const NAV_ITEMS = [
  { id: "bio" as const, label: "Bio" },
  { id: "experience" as const, label: "Experience" },
  { id: "work" as const, label: "Work" },
  { id: "projects" as const, label: "Projects" },
  { id: "contact" as const, label: "Contact" },
];

export function Header() {
  const activeSection = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
      role="banner"
    >
      <div className={styles.inner}>
        <a href="#bio" className={styles.logo} onClick={handleNavClick}>
          {portfolio.name.split(" ")[0]}
          <span className={styles.logoAccent}>.</span>
        </a>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`${styles.navLink} ${
                    activeSection === item.id ? styles.active : ""
                  }`}
                  aria-current={activeSection === item.id ? "true" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={`${styles.menuButton} ${menuOpen ? styles.menuOpen : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.menuBar} />
          <span className={styles.menuBar} />
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={`${styles.mobileNav} ${menuOpen ? styles.mobileNavOpen : ""}`}
        aria-label="Mobile"
        aria-hidden={!menuOpen}
      >
        <ul className={styles.mobileNavList}>
          {NAV_ITEMS.map((item, index) => (
            <li key={item.id} style={{ animationDelay: `${index * 50}ms` }}>
              <a
                href={`#${item.id}`}
                className={`${styles.mobileNavLink} ${
                  activeSection === item.id ? styles.active : ""
                }`}
                onClick={handleNavClick}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className={styles.mobileNavIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

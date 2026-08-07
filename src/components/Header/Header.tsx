"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NAV_ITEMS } from "@/constants/navigation";
import { portfolio } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import styles from "./Header.module.scss";

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg
        className={styles.menuIcon}
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 4L16 16M16 4L4 16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className={styles.menuIcon}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 6H17M3 10H17M3 14H17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Header() {
  const activeSection = useActiveSection();
  const navListRef = useRef<HTMLUListElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    document.body.classList.toggle("menu-open", menuOpen);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    const updateIndicator = () => {
      const list = navListRef.current;
      if (!list) return;

      const activeLink = list.querySelector<HTMLElement>(
        `a[href="#${activeSection}"]`,
      );
      if (!activeLink) return;

      const listRect = list.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      setIndicator({
        left: linkRect.left - listRect.left,
        width: linkRect.width,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeSection]);

  const handleNavClick = () => setMenuOpen(false);

  const toggleMenu = () => {
    setMenuOpen((open) => !open);
  };

  const mobileNav = mounted
    ? createPortal(
        <nav
          id="mobile-nav"
          className={`${styles.mobileNav} ${menuOpen ? styles.mobileNavOpen : ""}`}
          aria-label="Mobile"
          aria-hidden={!menuOpen}
        >
          <ul className={styles.mobileNavList}>
            {NAV_ITEMS.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`${styles.mobileNavLink} ${
                    activeSection === item.id ? styles.active : ""
                  }`}
                  onClick={handleNavClick}
                  tabIndex={menuOpen ? 0 : -1}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className={styles.mobileNavIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>,
        document.body,
      )
    : null;

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${
          menuOpen ? styles.menuOpen : ""
        }`}
        role="banner"
      >
        <div className={styles.inner}>
          <a href="#bio" className={styles.logo} onClick={handleNavClick}>
            {portfolio.name.split(" ")[0]}
            <span className={styles.logoAccent}>.</span>
          </a>

          <nav className={styles.nav} aria-label="Primary">
            <ul ref={navListRef} className={styles.navList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`${styles.navLink} ${
                      activeSection === item.id ? styles.active : ""
                    }`}
                    aria-current={
                      activeSection === item.id ? "true" : undefined
                    }
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <span
                className={styles.navIndicator}
                style={{
                  transform: `translateX(${indicator.left}px)`,
                  width: indicator.width,
                }}
                aria-hidden="true"
              />
            </ul>
          </nav>

          <button
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={toggleMenu}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>
      {mobileNav}
    </>
  );
}

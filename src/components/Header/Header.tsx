"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { NAV_ITEMS } from "@/constants/navigation";
import { portfolio } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import styles from "./Header.module.scss";

const MENU_ICON_PATH = "M3 6H17M3 10H17M3 14H17";
const CLOSE_ICON_PATH = "M4 4L16 16M16 4L4 16";

function MenuIcon({ open }: { open: boolean }) {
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
        d={open ? CLOSE_ICON_PATH : MENU_ICON_PATH}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const subscribeToNothing = () => () => {};

/** False on the server and during hydration, then true. */
function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}

export function Header() {
  const activeSection = useActiveSection();
  const navListRef = useRef<HTMLUListElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const isClient = useIsClient();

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

  const closeMenu = () => setMenuOpen(false);

  const mobileNav = isClient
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
                  onClick={closeMenu}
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
      >
        <div className={styles.inner}>
          <a href="#bio" className={styles.logo} onClick={closeMenu}>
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
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>
      {mobileNav}
    </>
  );
}

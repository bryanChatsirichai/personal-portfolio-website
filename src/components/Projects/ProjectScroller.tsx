"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./ProjectList.module.scss";

interface ProjectScrollerProps {
  /** Shown beside the previous and next buttons. */
  action: ReactNode;
  /** `<li>` elements. */
  children: ReactNode;
}

export function ProjectScroller({ action, children }: ProjectScrollerProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const update = () => {
      const { scrollLeft, scrollWidth, clientWidth } = scroller;
      // Zoomed displays report fractional positions that stop just short.
      setAtStart(scrollLeft <= 1);
      setAtEnd(scrollLeft + clientWidth >= scrollWidth - 1);
    };

    scroller.addEventListener("scroll", update, { passive: true });
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(scroller);
    return () => {
      scroller.removeEventListener("scroll", update);
      resizeObserver.disconnect();
    };
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const cardWidth = listRef.current?.firstElementChild?.clientWidth ?? 0;
    scrollerRef.current?.scrollBy({ left: direction * cardWidth });
  };

  return (
    <>
      <div className={styles.controls}>
        <div className={styles.action}>{action}</div>
        <button
          type="button"
          className={styles.control}
          aria-label="Previous project"
          disabled={atStart}
          onClick={() => scrollByCard(-1)}
        >
          ←
        </button>
        <button
          type="button"
          className={styles.control}
          aria-label="Next project"
          disabled={atEnd}
          onClick={() => scrollByCard(1)}
        >
          →
        </button>
      </div>
      <div
        ref={scrollerRef}
        className={styles.scroller}
        role="region"
        aria-label="Pinned projects"
        tabIndex={0}
      >
        <ul ref={listRef} className={styles.list}>
          {children}
        </ul>
      </div>
    </>
  );
}

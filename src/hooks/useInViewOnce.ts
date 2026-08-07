"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export interface UseInViewOptions {
  /** When true (default), inView stays true after first intersection */
  once?: boolean;
  rootMargin?: string;
  threshold?: number | number[];
}

export function useInViewOnce<T extends HTMLElement = HTMLElement>(
  options: UseInViewOptions = {},
): {
  ref: RefObject<T | null>;
  /** True while the element is intersecting (may become false when once is false) */
  inView: boolean;
  /** Sticky true after the element has intersected at least once */
  hasBeenInView: boolean;
} {
  const { once = true, rootMargin = "0px", threshold = 0.15 } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const [hasBeenInView, setHasBeenInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          setHasBeenInView(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, rootMargin, threshold]);

  return { ref, inView, hasBeenInView };
}

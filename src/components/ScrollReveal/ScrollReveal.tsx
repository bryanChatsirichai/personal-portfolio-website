"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import styles from "./ScrollReveal.module.scss";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Milliseconds to wait before the entrance starts. */
  delay?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>({
    rootMargin: "0px 0px -40px 0px",
    threshold: 0.15,
  });

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${className}`}
      data-visible={inView}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

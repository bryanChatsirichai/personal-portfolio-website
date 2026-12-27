"use client";

import { useEffect, useState, type ReactNode } from "react";
import styles from "./ExplainerFrame.module.scss";

/** Wait after a card comes into view before its animation starts. */
const LEAD_IN_MS = 400;
/** How long each step stays up. Leave enough time to read the longest caption. */
const STEP_MS = 2000;

interface ExplainerFrameProps {
  /** One caption per step, in order. */
  steps: string[];
  playing: boolean;
  /**
   * Decorative drawing, styled through the frame's `data-step` attribute. The
   * last step shows before the first play, and always under reduced motion, so
   * it must be a complete picture.
   */
  children: ReactNode;
}

export function ExplainerFrame({
  steps,
  playing,
  children,
}: ExplainerFrameProps) {
  // 0 is the resting picture before the first play; n shows step n.
  const [position, setPosition] = useState(0);
  const [paused, setPaused] = useState(false);
  const step = position === 0 ? steps.length - 1 : position - 1;

  useEffect(() => {
    if (!playing || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setTimeout(
      () => setPosition(position === steps.length ? 1 : position + 1),
      position === 0 ? LEAD_IN_MS : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [playing, paused, position, steps.length]);

  const showStep = (index: number) => {
    setPosition(index + 1);
    setPaused(true);
  };

  return (
    <div data-step={step}>
      <div className={styles.stage} aria-hidden="true">
        {children}
      </div>
      <ol className={styles.captions}>
        {steps.map((text, index) => (
          <li
            key={text}
            className={styles.caption}
            data-current={index === step}
          >
            {text}
          </li>
        ))}
      </ol>
      <div className={styles.controls}>
        {steps.map((text, index) => (
          <button
            key={text}
            type="button"
            className={styles.stepButton}
            aria-label={`Show step ${index + 1} of ${steps.length}`}
            aria-current={index === step ? "step" : undefined}
            onClick={() => showStep(index)}
          />
        ))}
        <button
          type="button"
          className={styles.playButton}
          onClick={() => setPaused(!paused)}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}

/** A still picture, for projects with something to show but no sequence. */
export function StillFrame({ children }: { children: ReactNode }) {
  return <div className={styles.still}>{children}</div>;
}

import { portfolio } from "@/data/portfolio";
import { ExplainerFrame } from "../ExplainerFrame";
import styles from "./SidebarExplainer.module.scss";

const STEPS = [
  "Your pinned apps sit in a slim strip on the sites you visit.",
  "Click one and it opens beside the page, already signed in.",
  "Switch to another instantly. The last four stay loaded.",
];

// The first of the extension's default pins, in order.
const PINS = ["messenger", "instagram", "x", "reddit", "discord"];

export function SidebarExplainer({ playing }: { playing: boolean }) {
  return (
    <ExplainerFrame steps={STEPS} playing={playing}>
      <div className={styles.page}>
        <p className={styles.pageName}>{portfolio.name}</p>
        <p className={styles.pageText}>{portfolio.bio}</p>
      </div>
      <div className={styles.panel}>
        <div className={styles.app} data-app="messenger">
          <div className={styles.panelTitle}>Messenger</div>
          <div className={styles.chat}>
            <p>Lunch at 1?</p>
            <p data-mine>Yes, see you there</p>
            <p>Table for four</p>
          </div>
        </div>
        <div className={styles.app} data-app="discord">
          <div className={styles.panelTitle}>Discord</div>
          <div className={styles.channel}>
            <p># releases</p>
            <p>
              <strong>Mei</strong> The build is green
            </p>
            <p>
              <strong>Arun</strong> Shipping it now
            </p>
          </div>
        </div>
      </div>
      <div className={styles.strip}>
        {PINS.map((pin) => (
          <div key={pin} className={styles.pin} data-pin={pin}>
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny local SVGs gain nothing from next/image */}
            <img
              src={`/projects/chrome_sidebar_extension/${pin}.svg`}
              alt=""
              width={22}
              height={22}
            />
          </div>
        ))}
      </div>
    </ExplainerFrame>
  );
}

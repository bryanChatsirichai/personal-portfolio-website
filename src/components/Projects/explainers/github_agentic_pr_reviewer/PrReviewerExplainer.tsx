import { ExplainerFrame } from "../ExplainerFrame";
import styles from "./PrReviewerExplainer.module.scss";

const STEPS = [
  "The reviewer starts from the lines a pull request changed.",
  "It writes up what looks wrong, but posts nothing yet.",
  "A second agent, the critic, checks the finding against the code.",
  "Confirmed findings are posted on the pull request as issues.",
];

const DIFF = [
  { line: 12, sign: "", code: "def total(prices, discount):" },
  { line: 13, sign: "", code: "    subtotal = sum(prices)" },
  { line: 14, sign: "-", code: "    return subtotal" },
  { line: 14, sign: "+", code: "    return subtotal - discount" },
];

// The finding's wording and layout follow orchestrator/threads.py in the repo.
export function PrReviewerExplainer({ playing }: { playing: boolean }) {
  return (
    <ExplainerFrame steps={STEPS} playing={playing}>
      <div className={styles.pullRequest}>
        <div className={styles.file}>cart.py</div>
        <div className={styles.diff}>
          {DIFF.map(({ line, sign, code }) => (
            <div key={code} className={styles.row} data-sign={sign}>
              <span className={styles.lineNumber}>{line}</span>
              <span>{sign}</span>
              <code>{code}</code>
            </div>
          ))}
        </div>
        <div className={styles.finding}>
          <div className={styles.status}>
            <span className={styles.waiting}>Waiting for the critic</span>
            <span className={styles.confirmed}>Critic: confirmed</span>
            <span className={styles.posted}>🤖 AI Review commented</span>
          </div>
          <div className={styles.body}>
            <strong>
              <span className={styles.issue}>❗ Issue: </span>
              F001 — Total can go below zero
            </strong>
            <p>A discount larger than the subtotal returns a negative total.</p>
            <p>
              Severity: <strong>medium</strong>
            </p>
          </div>
        </div>
      </div>
    </ExplainerFrame>
  );
}

import { ExplainerFrame } from "../ExplainerFrame";
import styles from "./BrowserAutomationExplainer.module.scss";

const STEPS = [
  "Your AI agent works in the browser you already use, in its own orange tab group.",
  "It can't use your other tabs. The extension refuses.",
  "Text it reads comes back marked as untrusted, so a page can't pose as you.",
];

// Tool names, the refusal and the tag are the ones the repo's code uses.
export function BrowserAutomationExplainer({ playing }: { playing: boolean }) {
  return (
    <ExplainerFrame steps={STEPS} playing={playing}>
      <div className={styles.browser}>
        <div className={styles.tabs}>
          <span className={styles.ownTab}>Inbox</span>
          <span className={styles.group}>MCP Browser</span>
          <span className={styles.agentTab}>Example Domain</span>
        </div>
        <div className={styles.page}>
          <p className={styles.pageTitle}>Example Domain</p>
          <p>
            <span className={styles.pageText}>
              This domain is for use in documentation examples without needing
              permission.
            </span>
          </p>
        </div>
      </div>
      <div className={styles.log}>
        <div className={styles.call}>
          <p>navigate</p>
          <p className={styles.detail}>{'{ url: "example.com" }'}</p>
        </div>
        <div className={styles.call}>
          <p>{"get_page_text { tabId: 12 }"}</p>
          <p className={styles.refusal}>NOT_IN_GROUP</p>
          <p className={styles.detail}>
            Tab 12 is not in the “MCP Browser” tab group, so it cannot be used.
          </p>
        </div>
        <div className={styles.call}>
          <p>get_page_text</p>
          <p className={styles.fence}>{"<untrusted-browser-content>"}</p>
          <p className={styles.detail}>This domain is for use in…</p>
          <p className={styles.fence}>{"</untrusted-browser-content>"}</p>
        </div>
      </div>
    </ExplainerFrame>
  );
}

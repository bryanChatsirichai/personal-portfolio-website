import { MobileSectionNav } from "./MobileSectionNav";
import styles from "./Footer.module.scss";

interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <>
      <MobileSectionNav />
      <footer className={styles.footer}>
        <div className={styles.inner}>
          <p className={styles.copyright}>
            © {year} {name}
          </p>
          <a href="#bio" className={styles.backToTop}>
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}

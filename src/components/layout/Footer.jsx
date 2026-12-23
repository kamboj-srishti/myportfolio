import { GithubIcon, LinkedinIcon, MailIcon } from '../common/Icons';
import styles from './Footer.module.css';

export function Footer({ owner }) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.topBorder} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <span className={styles.brand}>
          <span className={styles.bracket}>&lt;</span>
          <span>{owner.brandLeft}</span>
          <span className={styles.bracket}>/</span>
          <span>{owner.brandRight}</span>
          <span className={styles.bracket}>&gt;</span>
        </span>

        <p className={styles.copy}>
          © {year} {owner.brandLeft} {owner.brandRight}. All rights reserved.
        </p>

        <div className={styles.socials}>
          <a
            href={owner.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label="GitHub"
          >
            <GithubIcon />
          </a>
          <a
            href={owner.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label="LinkedIn"
          >
            <LinkedinIcon />
          </a>
          <a
            href={`mailto:${owner.email}`}
            className={styles.socialBtn}
            aria-label="Email"
          >
            <MailIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}

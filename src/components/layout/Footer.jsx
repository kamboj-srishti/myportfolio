import styles from './Footer.module.css';

export function Footer({ owner }) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.meta}>
          <p className={styles.name}>
            {owner.name} · {owner.role}
          </p>
          <p className={styles.stackNote}>
            Built purely with semantic HTML5, modern CSS3, and React.js — zero UI libraries.
          </p>
        </div>

        <div className={styles.links}>
          <a href={owner.github} target="_blank" rel="noreferrer" className={styles.link}>
            GitHub
          </a>
          <a href={owner.linkedin} target="_blank" rel="noreferrer" className={styles.link}>
            LinkedIn
          </a>
          <a href={`mailto:${owner.email}`} className={styles.link}>
            Email
          </a>
        </div>

        <p className={styles.copy}>© {year} {owner.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

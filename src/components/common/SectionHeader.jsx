import styles from './SectionHeader.module.css';

export function SectionHeader({ title, subtitle, titleId }) {
  return (
    <header className={styles.header}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <div className={styles.underline} aria-hidden="true" />
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </header>
  );
}

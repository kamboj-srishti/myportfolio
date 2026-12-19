import { ArrowUpRightIcon } from '../common/Icons';
import styles from './HeroSection.module.css';

export function HeroSection({ owner, impactMetrics, frontendPillars }) {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.intro}>
            <div className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              <span>{owner.availability}</span>
            </div>

            <h1 id="hero-heading" className={styles.heading}>
              Hi, I&apos;m <span className={styles.accentText}>{owner.name}</span>.{' '}
              {owner.headline}
            </h1>

            <p className={styles.summary}>{owner.summary}</p>

            <div className={styles.ctaRow}>
              <a href="#projects" className={styles.primaryBtn}>
                <span>Explore Frontend Work</span>
                <ArrowUpRightIcon />
              </a>
              <a href="#contact" className={styles.secondaryBtn}>
                Get in Touch
              </a>
            </div>
          </div>

          <aside className={styles.pillarsCard} aria-label="Frontend Craftsmanship Pillars">
            <p className={styles.pillarsTitle}>Core Frontend Craft</p>
            <ul className={styles.pillarsList}>
              {frontendPillars.map((pillar) => (
                <li key={pillar.title} className={styles.pillarItem}>
                  <h2 className={styles.pillarHeading}>{pillar.title}</h2>
                  <p className={styles.pillarDesc}>{pillar.description}</p>
                  <code className={styles.pillarCode}>{pillar.code}</code>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <dl className={styles.metricsGrid} aria-label="Frontend Impact Metrics">
          {impactMetrics.map((metric) => (
            <div key={metric.label} className={styles.metricCard}>
              <dt className={styles.metricLabel}>{metric.label}</dt>
              <dd className={styles.metricValue}>{metric.value}</dd>
              <dd className={styles.metricDetail}>{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import { CheckIcon } from '../common/Icons';
import { SectionHeader } from '../common/SectionHeader';
import styles from './ExperienceSection.module.css';

export function ExperienceSection({ experience, education, certifications }) {
  return (
    <section
      id="experience"
      className="section section-alt"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <SectionHeader
          titleId="experience-heading"
          eyebrow="Background"
          title="Experience & Credentials"
          subtitle="Delivering measurable frontend improvements in production enterprise environments."
        />

        <div className={styles.layout}>
          <div className={styles.timeline}>
            {experience.map((job) => (
              <article key={job.company} className={styles.jobCard}>
                <div className={styles.jobHeader}>
                  <div>
                    <h3 className={styles.role}>{job.role}</h3>
                    <p className={styles.company}>
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <span className={styles.period}>{job.period}</span>
                </div>

                <ul className={styles.highlights}>
                  {job.highlights.map((item) => (
                    <li key={item} className={styles.highlightItem}>
                      <span className={styles.checkIcon}>
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoHeading}>Education</h3>
              <p className={styles.degree}>{education.degree}</p>
              <p className={styles.institution}>{education.institution}</p>
              <p className={styles.meta}>
                {education.period} · {education.location} · Score: {education.score}
              </p>
            </div>

            <div className={styles.infoCard}>
              <h3 className={styles.infoHeading}>Frontend Certifications</h3>
              <ul className={styles.certList}>
                {certifications.map((cert) => (
                  <li key={cert} className={styles.certBadge}>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

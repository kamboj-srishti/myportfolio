import { CheckIcon } from '../common/Icons';
import { SectionHeader } from '../common/SectionHeader';
import styles from './ExperienceSection.module.css';

export function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <SectionHeader
          titleId="experience-heading"
          title="Experience"
          subtitle="A collection of my work experience and measurable frontend impact delivered in production enterprise environments."
        />

        <div className={styles.timeline}>
          {experience.map((job) => (
            <article key={job.company} className={styles.entry}>
              <div className={styles.node} aria-hidden="true" />

              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.role}>{job.role}</h3>
                    <p className={styles.company}>
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <span className={styles.period}>{job.period}</span>
                </div>

                {job.summary && <p className={styles.summary}>{job.summary}</p>}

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

                {job.skills && (
                  <div className={styles.skillsWrap}>
                    <span className={styles.skillsLabel}>Skills:</span>
                    <ul className={styles.skillsList}>
                      {job.skills.map((skill) => (
                        <li key={skill} className={styles.skillChip}>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

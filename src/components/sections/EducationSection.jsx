import { SectionHeader } from '../common/SectionHeader';
import styles from './EducationSection.module.css';

export function EducationSection({ education }) {
  return (
    <section id="education" className="section section-gradient" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeader
          titleId="education-heading"
          title="Education"
          subtitle="My academic foundation in computer applications and software engineering."
        />

        <div className={styles.timeline}>
          {education.map((item) => (
            <article key={item.institution} className={styles.entry}>
              <div className={styles.node} aria-hidden="true" />

              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.degree}>{item.degree}</h3>
                    <p className={styles.institution}>
                      {item.institution} · {item.location}
                    </p>
                  </div>
                  <span className={styles.period}>{item.period}</span>
                </div>

                <p className={styles.grade}>Grade: {item.score}</p>
                <p className={styles.description}>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

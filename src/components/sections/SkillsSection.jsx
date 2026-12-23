import { SectionHeader } from '../common/SectionHeader';
import styles from './SkillsSection.module.css';

export function SkillsSection({ skillGroups }) {
  return (
    <section id="skills" className="section section-gradient" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          titleId="skills-heading"
          title="Skills"
          subtitle="A collection of my frontend engineering skills and core technologies honed across production web applications."
        />

        <div className={styles.grid}>
          {skillGroups.map((group) => (
            <article key={group.title} className={styles.card}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <ul className={styles.pillGrid}>
                {group.items.map((skill) => (
                  <li key={skill} className={styles.pill}>
                    <span className={styles.pillDot} aria-hidden="true" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

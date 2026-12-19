import { useState } from 'react';
import { SectionHeader } from '../common/SectionHeader';
import styles from './SkillsSection.module.css';

export function SkillsSection({ categories, skills }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="section section-alt" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          titleId="skills-heading"
          eyebrow="Frontend Stack"
          title="HTML5, CSS3 & React.js Craftsmanship"
          subtitle="Focused purely on modern browser fundamentals, component architecture, and accessible UI engineering."
        />

        <div className={styles.tabs} role="tablist" aria-label="Filter skills by category">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`${styles.tab} ${isSelected ? styles.tabActive : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <ul className={styles.grid} aria-live="polite">
          {filteredSkills.map((skill) => (
            <li key={skill.name} className={styles.card}>
              <div className={styles.cardTop}>
                <div>
                  <h3 className={styles.skillName}>{skill.name}</h3>
                  <span className={styles.skillCategory}>{skill.category}</span>
                </div>
                <span className={styles.skillLevel}>{skill.level}%</span>
              </div>

              <div
                className={styles.meterTrack}
                role="progressbar"
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency ${skill.level}%`}
              >
                <div className={styles.meterFill} style={{ width: `${skill.level}%` }} />
              </div>

              <p className={styles.skillNote}>{skill.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

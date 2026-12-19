import { useState } from 'react';
import { useModal } from '../../hooks/useModal';
import { ArrowUpRightIcon, CheckIcon, CloseIcon } from '../common/Icons';
import { SectionHeader } from '../common/SectionHeader';
import styles from './ProjectsSection.module.css';

export function ProjectsSection({ categories, projects }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  useModal(Boolean(activeProject), () => setActiveProject(null));

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader
          titleId="projects-heading"
          eyebrow="Selected Work"
          title="Frontend Case Studies & Interactive Apps"
          subtitle="Production interfaces engineered with clean React component hierarchies, semantic HTML5, and modular CSS3."
        />

        <div className={styles.tabs} role="tablist" aria-label="Filter projects by category">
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

        <div className={styles.grid}>
          {visibleProjects.map((project) => (
            <article key={project.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.category}>{project.category}</span>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectSubtitle}>{project.subtitle}</p>
              </div>

              <p className={styles.summary}>{project.summary}</p>

              <p className={styles.metrics}>{project.metrics}</p>

              <ul className={styles.stackList} aria-label={`${project.title} technologies`}>
                {project.stack.map((tech) => (
                  <li key={tech} className={styles.stackTag}>
                    {tech}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={styles.detailBtn}
                onClick={() => setActiveProject(project)}
              >
                <span>Inspect Frontend Architecture</span>
                <ArrowUpRightIcon />
              </button>
            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className={styles.backdrop}
          onClick={() => setActiveProject(null)}
          role="presentation"
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div>
                <span className={styles.category}>{activeProject.category}</span>
                <h3 id="project-modal-title" className={styles.modalTitle}>
                  {activeProject.title} — {activeProject.subtitle}
                </h3>
              </div>

              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <CloseIcon />
              </button>
            </div>

            <p className={styles.modalNotes}>{activeProject.architectureNotes}</p>

            <h4 className={styles.highlightsHeading}>Key Frontend Contributions</h4>
            <ul className={styles.highlightsList}>
              {activeProject.highlights.map((item) => (
                <li key={item} className={styles.highlightItem}>
                  <span className={styles.checkIcon}>
                    <CheckIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <ul className={styles.stackList}>
              {activeProject.stack.map((tech) => (
                <li key={tech} className={styles.stackTag}>
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

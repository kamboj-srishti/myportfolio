import { useEffect, useState } from 'react';
import { scrollToSection } from '../../utils/scrollToSection';
import { CloseIcon, GithubIcon, LinkedinIcon, MenuIcon } from '../common/Icons';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ owner, activeSection, onOpenCertifications }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  const handleCertificationsClick = () => {
    setMenuOpen(false);
    onOpenCertifications();
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <button
          type="button"
          className={styles.brand}
          aria-label={`${owner.name} — Home`}
          onClick={() => handleNavClick('about')}
        >
          <span className={styles.bracket}>&lt;</span>
          <span className={styles.brandText}>{owner.brandLeft}</span>
          <span className={styles.bracket}>/</span>
          <span className={styles.brandText}>{owner.brandRight}</span>
          <span className={styles.bracket}>&gt;</span>
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
        >
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                className={styles.navLink}
                onClick={handleCertificationsClick}
              >
                Certifications
              </button>
            </li>
          </ul>
        </nav>

        <div className={styles.actions}>
          <a
            href={owner.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="GitHub profile"
          >
            <GithubIcon />
          </a>
          <a
            href={owner.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="LinkedIn profile"
          >
            <LinkedinIcon />
          </a>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}

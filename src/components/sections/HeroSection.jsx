import { useEffect, useState } from 'react';
import { scrollToSection } from '../../utils/scrollToSection';
import styles from './HeroSection.module.css';

export function HeroSection({ owner }) {
  const roles = owner.typingRoles ?? [owner.role];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const current = roles[roleIndex % roles.length];
    const speed = isDeleting ? 45 : 85;

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayed.length < current.length) {
        setDisplayed(current.slice(0, displayed.length + 1));
      } else if (!isDeleting && displayed.length === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && displayed.length > 0) {
        setDisplayed(current.slice(0, displayed.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, !isDeleting && displayed.length === current.length ? 1500 : speed);

    return () => window.clearTimeout(timer);
  }, [displayed, isDeleting, roleIndex, roles]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section id="about" className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.greeting}>Hi, I am</p>

          <h1 id="hero-heading" className={styles.name}>
            {owner.brandLeft} {owner.brandRight}
          </h1>

          <h2 className={styles.roleLine}>
            <span>I am a </span>
            <span className={styles.typingText}>{displayed}</span>
            <span className={styles.cursor} aria-hidden="true">|</span>
          </h2>

          <p className={styles.summary}>{owner.summary}</p>

          <div className={styles.ctaRow}>
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={() => scrollToSection('contact')}
            >
              GET IN TOUCH
            </button>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => scrollToSection('projects')}
            >
              VIEW PROJECTS
            </button>
          </div>
        </div>

        {/* <div className={styles.photoColumn}>
          <div
            className={styles.photoTilt}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(${
                tilt.rx || tilt.ry ? 1.04 : 1
              }, ${tilt.rx || tilt.ry ? 1.04 : 1}, 1)`,
            }}
          >
            {!photoError ? (
              <img
                src={owner.photoUrl}
                alt={owner.photoAlt}
                className={styles.photo}
                onError={() => setPhotoError(true)}
              />
            ) : (
              <div className={styles.photoFallback} role="img" aria-label={owner.photoAlt}>
                <span className={styles.initials}>
                  {owner.brandLeft?.[0]}
                  {owner.brandRight?.[0]}
                </span>
                <span className={styles.fallbackHint}>Add public/images/profile.jpg</span>
              </div>
            )}
          </div>
        </div> */}
      </div>
    </section>
  );
}

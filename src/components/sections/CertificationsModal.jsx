import { useModal } from '../../hooks/useModal';
import { AwardIcon, CloseIcon } from '../common/Icons';
import styles from './CertificationsModal.module.css';

export function CertificationsModal({ isOpen, onClose, certifications }) {
  useModal(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={onClose} role="presentation">
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certifications-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <div className={styles.titleWrap}>
            <h2 id="certifications-modal-title" className={styles.title}>
              Certifications
            </h2>
            <div className={styles.underline} aria-hidden="true" />
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close certifications modal"
          >
            <CloseIcon />
          </button>
        </div>

        <div className={styles.grid}>
          {certifications.map((cert) => (
            <article key={cert.title} className={styles.card}>
              <div className={styles.iconBox}>
                <AwardIcon />
              </div>
              <div>
                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.issuer}>{cert.issuer}</p>
                <p className={styles.desc}>{cert.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

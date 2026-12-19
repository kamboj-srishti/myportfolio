import { useState } from 'react';
import { CheckIcon, MailIcon, MapPinIcon, PhoneIcon } from '../common/Icons';
import { SectionHeader } from '../common/SectionHeader';
import styles from './ContactSection.module.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

function validate(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }
  return errors;
}

export function ContactSection({ owner }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          titleId="contact-heading"
          eyebrow="Get in Touch"
          title="Let's Build Great Interfaces"
          subtitle="Open to frontend engineering discussions, React UI architecture reviews, and new opportunities."
        />

        <div className={styles.grid}>
          <div className={styles.infoCard}>
            <h3 className={styles.cardHeading}>Direct Channels</h3>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <span className={styles.iconWrap}>
                  <MailIcon />
                </span>
                <div>
                  <span className={styles.label}>Email</span>
                  <a href={`mailto:${owner.email}`} className={styles.value}>
                    {owner.email}
                  </a>
                </div>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.iconWrap}>
                  <PhoneIcon />
                </span>
                <div>
                  <span className={styles.label}>Phone</span>
                  <a href={`tel:${owner.phone}`} className={styles.value}>
                    {owner.phone}
                  </a>
                </div>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.iconWrap}>
                  <MapPinIcon />
                </span>
                <div>
                  <span className={styles.label}>Location</span>
                  <span className={styles.value}>{owner.location}</span>
                </div>
              </li>
            </ul>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="contact-name" className={styles.fieldLabel}>
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
              />
              {errors.name && (
                <p id="contact-name-error" className={styles.errorText} role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email" className={styles.fieldLabel}>
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
              />
              {errors.email && (
                <p id="contact-email-error" className={styles.errorText} role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message" className={styles.fieldLabel}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about your frontend role or project..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${styles.input} ${styles.textarea} ${
                  errors.message ? styles.inputError : ''
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" className={styles.errorText} role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className={styles.submitBtn}>
              Send Message
            </button>

            {submitted && (
              <p className={styles.successBanner} role="status" aria-live="polite">
                <CheckIcon />
                <span>
                  Thanks for reaching out! Your message has been validated — feel free to
                  also email me directly at {owner.email}.
                </span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

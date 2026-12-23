import { useState } from 'react';
import { CheckIcon } from '../common/Icons';
import { SectionHeader } from '../common/SectionHeader';
import styles from './ContactSection.module.css';

const INITIAL_FORM = {
  email: '',
  name: '',
  subject: '',
  message: '',
};

function validate(values) {
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

export function ContactSection({ owner }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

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

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          titleId="contact-heading"
          title="Contact"
          subtitle="I'd love to hear from you — reach out for any opportunities or questions!"
        />

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Connect With Me 🚀</h3>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="contact-email" className="sr-only">
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Your Email"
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
              <label htmlFor="contact-name" className="sr-only">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your Name"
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
              <label htmlFor="contact-subject" className="sr-only">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={`${styles.input} ${errors.subject ? styles.inputError : ''}`}
              />
              {errors.subject && (
                <p id="contact-subject-error" className={styles.errorText} role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message" className="sr-only">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Message"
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
              Send
            </button>

            {submitted && (
              <p className={styles.successBanner} role="status" aria-live="polite">
                <CheckIcon />
                <span>
                  Message validated! You can also reach me directly at {owner.email}.
                </span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { images } from "../../constants/images.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import { submitPartnerRequest } from "../../lib/api.js";
import { getEmailError, getPhoneError } from "../../lib/validation.js";
import styles from "./CtaBanner.module.css";

export function CtaBanner() {
  const isMobile = useIsMobile();
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!formOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setFormOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [formOpen]);

  function openForm() {
    setError(null);
    setSuccess(false);
    setFormOpen(true);
  }

  function closeForm() {
    if (submitting) return;
    setFormOpen(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Укажите ваше имя");
      return;
    }

    const phoneError = getPhoneError(phone);
    if (phoneError) {
      setError(phoneError);
      return;
    }

    const emailError = getEmailError(email);
    if (emailError) {
      setError(emailError);
      return;
    }

    setSubmitting(true);
    try {
      await submitPartnerRequest({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
      });
      setSuccess(true);
      setName("");
      setPhone("");
      setEmail("");
    } catch (err) {
      setError(err.message ?? "Не удалось отправить заявку");
    } finally {
      setSubmitting(false);
    }
  }

  const sectionClassName = isMobile ? `${styles.section} ${styles.sectionMobile}` : styles.section;
  const contentClassName = isMobile ? `${styles.content} ${styles.contentMobile}` : styles.content;
  const titleClassName = isMobile ? `${styles.title} ${styles.titleMobile}` : styles.title;
  const textClassName = isMobile ? `${styles.text} ${styles.textMobile}` : styles.text;
  const ctaBtnClassName = isMobile ? `${styles.ctaBtn} ${styles.ctaBtnMobile}` : styles.ctaBtn;
  const modalBackdropClassName = isMobile
    ? `${styles.modalBackdrop} ${styles.modalBackdropMobile}`
    : styles.modalBackdrop;
  const modalClassName = isMobile ? `${styles.modal} ${styles.modalMobile}` : styles.modal;
  const modalTitleClassName = isMobile
    ? `${styles.modalTitle} ${styles.modalTitleMobile}`
    : styles.modalTitle;

  return (
    <>
      <section className={sectionClassName}>
        <div
          className={styles.bg}
          style={{ backgroundImage: `url(${images.cta})` }}
        />
        <div className={styles.overlay} />
        <div className={contentClassName}>
          <div className={styles.inner}>
            <h2 className={titleClassName}>Станьте нашим партнёром</h2>
            <p className={textClassName}>
              Оставьте заявку, чтобы добавить ваш домик в каталог. Мы свяжемся с вами в течение дня.
            </p>
            <button type="button" onClick={openForm} className={ctaBtnClassName}>
              оставить заявку
            </button>
          </div>
        </div>
      </section>

      {mounted && formOpen && createPortal(
        <div role="presentation" onClick={closeForm} className={modalBackdropClassName}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-form-title"
            onClick={(e) => e.stopPropagation()}
            className={modalClassName}
          >
            <div className={styles.modalHeader}>
              <h3 id="partner-form-title" className={modalTitleClassName}>
                Заявка партнёра
              </h3>
              <button
                type="button"
                onClick={closeForm}
                disabled={submitting}
                aria-label="Закрыть"
                className={styles.closeBtn}
              >
                ×
              </button>
            </div>

            {success ? (
              <div>
                <p className={styles.successText}>
                  Спасибо! Заявка отправлена — мы свяжемся с вами в течение дня.
                </p>
                <button
                  type="button"
                  className={`primary-btn ${styles.fullWidthBtn}`}
                  onClick={closeForm}
                >
                  Закрыть
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>
                    ФИО <span className={styles.required}>*</span>
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    disabled={submitting}
                    className={styles.input}
                  />
                </label>

                <label className={styles.field}>
                  <span className={styles.fieldLabel}>
                    Телефон <span className={styles.required}>*</span>
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 999 123-45-67"
                    required
                    disabled={submitting}
                    className={styles.input}
                  />
                </label>

                <label className={`${styles.field} ${styles.fieldLast}`}>
                  <span className={styles.fieldLabel}>Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={submitting}
                    className={styles.input}
                  />
                </label>

                {error && <p className={styles.formError}>{error}</p>}

                <button
                  type="submit"
                  className={`primary-btn ${styles.fullWidthBtn}`}
                  disabled={submitting}
                >
                  {submitting ? "Отправляем…" : "Отправить заявку"}
                </button>
              </form>
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

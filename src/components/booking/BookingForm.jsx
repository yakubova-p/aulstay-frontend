"use client";

import styles from "./BookingPage.module.css";

export function BookingForm({
  guestName,
  guestPhone,
  guestEmail,
  guestCount,
  comment,
  onChange,
  onSubmit,
  submitting,
  error,
  disabled,
}) {
  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <h3 className={styles.formTitle}>Данные гостя</h3>

      <label className={styles.field}>
        <span className={styles.label}>Имя</span>
        <input
          type="text"
          name="guest_name"
          className={styles.input}
          value={guestName}
          onChange={(e) => onChange("guestName", e.target.value)}
          placeholder="Как к вам обращаться"
          required
          disabled={disabled || submitting}
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Телефон</span>
        <input
          type="tel"
          name="guest_phone"
          className={styles.input}
          value={guestPhone}
          onChange={(e) => onChange("guestPhone", e.target.value)}
          placeholder="+7 999 123-45-67"
          required
          disabled={disabled || submitting}
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Email</span>
        <input
          type="email"
          name="guest_email"
          className={styles.input}
          value={guestEmail}
          onChange={(e) => onChange("guestEmail", e.target.value)}
          placeholder="anna@example.com"
          required
          disabled={disabled || submitting}
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Количество гостей</span>
        <input
          type="number"
          name="guest_count"
          className={styles.input}
          min={1}
          max={20}
          value={guestCount}
          onChange={(e) => onChange("guestCount", e.target.value)}
          required
          disabled={disabled || submitting}
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Комментарий</span>
        <textarea
          name="comment"
          className={`${styles.input} ${styles.textarea}`}
          value={comment}
          onChange={(e) => onChange("comment", e.target.value)}
          placeholder="Пожелания, время заезда…"
          rows={3}
          disabled={disabled || submitting}
        />
      </label>

      {error && <p className={styles.formError}>{error}</p>}

      <button
        type="submit"
        className={`primary-btn ${styles.submitBtn}`}
        disabled={disabled || submitting}
      >
        {submitting ? "Отправляем…" : "Забронировать"}
      </button>
    </form>
  );
}

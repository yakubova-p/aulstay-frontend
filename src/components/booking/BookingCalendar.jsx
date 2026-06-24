"use client";

import { useMemo } from "react";
import {
  formatDateISO,
  getCalendarDays,
  getMonthLabel,
  getWeekdayLabels,
  isBeforeToday,
} from "../../lib/dates.js";
import styles from "./BookingCalendar.module.css";

export function BookingCalendar({
  year,
  month,
  unavailable,
  maxBookableISO,
  checkIn,
  checkOut,
  canGoPrev,
  canGoNext,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
}) {
  const days = useMemo(() => getCalendarDays(year, month), [year, month]);
  const weekdays = getWeekdayLabels();

  function isDayDisabled(date) {
    const iso = formatDateISO(date);
    return isBeforeToday(date) || iso > maxBookableISO || unavailable.has(iso);
  }

  function dayClass(date) {
    const iso = formatDateISO(date);
    const classes = [styles.day];

    if (isBeforeToday(date) || iso > maxBookableISO) {
      classes.push(styles.dayPast);
      return classes.join(" ");
    }

    if (unavailable.has(iso)) {
      classes.push(styles.dayUnavailable);
      return classes.join(" ");
    }

    if (checkIn === iso || checkOut === iso) {
      classes.push(styles.daySelected);
    } else if (checkIn && checkOut && iso > checkIn && iso < checkOut) {
      classes.push(styles.dayInRange);
    } else {
      classes.push(styles.dayAvailable);
    }

    return classes.join(" ");
  }

  function handleDayClick(date) {
    if (isDayDisabled(date)) return;
    onSelectDate(formatDateISO(date));
  }

  return (
    <div className={styles.calendar}>
      <div className={styles.calendarHeader}>
        <button
          type="button"
          className={styles.calendarNav}
          onClick={onPrevMonth}
          disabled={!canGoPrev}
          aria-label="Предыдущий месяц"
        >
          ‹
        </button>
        <span className={styles.calendarTitle}>{getMonthLabel(year, month)}</span>
        <button
          type="button"
          className={styles.calendarNav}
          onClick={onNextMonth}
          disabled={!canGoNext}
          aria-label="Следующий месяц"
        >
          ›
        </button>
      </div>

      <div className={styles.weekdays}>
        {weekdays.map((label) => (
          <span key={label} className={styles.weekday}>
            {label}
          </span>
        ))}
      </div>

      <div className={styles.daysGrid}>
        {days.map((date, i) =>
          date ? (
            <button
              key={formatDateISO(date)}
              type="button"
              className={dayClass(date)}
              onClick={() => handleDayClick(date)}
              disabled={isDayDisabled(date)}
            >
              {date.getDate()}
            </button>
          ) : (
            <span key={`empty-${i}`} className={styles.dayEmpty} />
          ),
        )}
      </div>

      <div className={styles.calendarLegend}>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.legendAvailable}`} />
          Свободно
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.legendUnavailable}`} />
          Занято
        </span>
      </div>
    </div>
  );
}
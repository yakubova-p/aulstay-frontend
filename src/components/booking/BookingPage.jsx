"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import {
  getHome,
  getHomeCalendar,
  createBooking,
  normalizeUnavailableDates,
} from "../../lib/api.js";
import {
  canGoToNextMonth,
  canGoToPrevMonth,
  daysBetween,
  eachDateInRange,
  getBookableCalendarRange,
} from "../../lib/dates.js";
import { getEmailError, getPhoneError } from "../../lib/validation.js";
import { getAmenityLabel } from "../../constants/amenities.js";
import { BookingCalendar } from "./BookingCalendar.jsx";
import { BookingForm } from "./BookingForm.jsx";
import styles from "./BookingPage.module.css";

function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU").format(value);
}

function formatDisplayDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

function formatDescription(text) {
  return text.replace(/\\n/g, "\n");
}

function rangeHasUnavailable(checkIn, checkOut, unavailable) {
  for (const d of eachDateInRange(checkIn, checkOut)) {
    if (unavailable.has(d)) return true;
  }
  return false;
}

export function BookingPage({ homeId }) {
  const isMobile = useIsMobile();
  const today = useMemo(() => new Date(), []);

  const [home, setHome] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [unavailable, setUnavailable] = useState(new Set());
  const [calendarLoading, setCalendarLoading] = useState(false);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [activePhoto, setActivePhoto] = useState(0);

  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const [comment, setComment] = useState("");
  const [policyAccepted, setPolicyAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [success, setSuccess] = useState(false);

  const calendarRange = useMemo(() => getBookableCalendarRange(today), [today]);

  useEffect(() => {
    let cancelled = false;

    async function loadHome() {
      setLoading(true);
      setLoadError(null);
      try {
        const data = await getHome(homeId);
        if (!cancelled) setHome(data);
      } catch (err) {
        if (!cancelled) setLoadError(err.message ?? "Не удалось загрузить домик");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadHome();
    return () => {
      cancelled = true;
    };
  }, [homeId]);

  const loadCalendar = useCallback(async () => {
    setCalendarLoading(true);
    try {
      const data = await getHomeCalendar(
        homeId,
        calendarRange.fromISO,
        calendarRange.toISO,
      );
      setUnavailable(normalizeUnavailableDates(data));
    } catch {
      /* calendar errors are non-fatal */
    } finally {
      setCalendarLoading(false);
    }
  }, [homeId, calendarRange]);

  useEffect(() => {
    loadCalendar();
  }, [loadCalendar]);

  const nights = checkIn && checkOut ? daysBetween(checkIn, checkOut) : 0;
  const totalPrice =
    home && nights > 0 ? home.price_per_night * nights : 0;

  const dateSummary = useMemo(() => {
    if (!checkIn) return "Выберите дату заезда";
    if (!checkOut) return "Выберите дату выезда";
    if (nights <= 0) return "Дата выезда должна быть позже заезда";
    return `${formatDisplayDate(checkIn)} — ${formatDisplayDate(checkOut)} · ${nights} ${nightsLabel(nights)}`;
  }, [checkIn, checkOut, nights]);

  function handleSelectDate(iso) {
    setFormError(null);

    if (iso > calendarRange.maxBookableISO) {
      return;
    }

    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(iso);
      setCheckOut(null);
      return;
    }

    if (iso <= checkIn) {
      setCheckIn(iso);
      setCheckOut(null);
      return;
    }

    if (rangeHasUnavailable(checkIn, iso, unavailable)) {
      setFormError("В выбранном периоде есть занятые даты. Выберите другие даты.");
      return;
    }

    setCheckOut(iso);
  }

  const canGoPrev = canGoToPrevMonth(viewYear, viewMonth, calendarRange);
  const canGoNext = canGoToNextMonth(viewYear, viewMonth, calendarRange);

  function handlePrevMonth() {
    if (!canGoPrev) return;

    setViewMonth((m) => {
      if (m === 0) {
        setViewYear((y) => y - 1);
        return 11;
      }
      return m - 1;
    });
  }

  function handleNextMonth() {
    if (!canGoNext) return;

    setViewMonth((m) => {
      if (m === 11) {
        setViewYear((y) => y + 1);
        return 0;
      }
      return m + 1;
    });
  }

  function handleFormChange(field, value) {
    const setters = {
      guestName: setGuestName,
      guestPhone: setGuestPhone,
      guestEmail: setGuestEmail,
      guestCount: setGuestCount,
      comment: setComment,
      policyAccepted: setPolicyAccepted,
    };
    setters[field]?.(value);
    setFormError(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError(null);

    if (!checkIn || !checkOut) {
      setFormError("Выберите даты заезда и выезда в календаре");
      return;
    }

    if (nights <= 0) {
      setFormError("Дата выезда должна быть позже даты заезда");
      return;
    }

    if (rangeHasUnavailable(checkIn, checkOut, unavailable)) {
      setFormError("Выбранный период содержит занятые даты");
      return;
    }

    if (checkOut > calendarRange.maxBookableISO) {
      setFormError("Бронирование доступно только на 3 месяца вперёд");
      return;
    }

    if (!policyAccepted) {
      setFormError("Подтвердите согласие с политикой обработки персональных данных");
      return;
    }

    if (!guestCount || guestCount < 1) {
      setFormError("Укажите количество гостей");
      return;
    }

    if (home.max_guests && guestCount > home.max_guests) {
      setFormError(`Максимум ${home.max_guests} гостей`);
      return;
    }

    const phoneError = getPhoneError(guestPhone);
    if (phoneError) {
      setFormError(phoneError);
      return;
    }

    const emailError = getEmailError(guestEmail, { required: true });
    if (emailError) {
      setFormError(emailError);
      return;
    }

    setSubmitting(true);
    try {
      await createBooking({
        home_id: homeId,
        check_in: checkIn,
        check_out: checkOut,
        guest_name: guestName.trim(),
        guest_phone: guestPhone.trim(),
        guest_email: guestEmail.trim(),
        guest_count: guestCount,
        comment: comment.trim() || undefined,
      });
      setSuccess(true);
    } catch (err) {
      setFormError(err.message ?? "Не удалось отправить заявку");
    } finally {
      setSubmitting(false);
    }
  }

  const pageClass = isMobile ? `${styles.page} ${styles.pageMobile}` : styles.page;
  const layoutClass = isMobile ? `${styles.layout} ${styles.layoutMobile}` : styles.layout;
  const sidebarClass = isMobile ? `${styles.sidebar} ${styles.sidebarMobile}` : styles.sidebar;

  if (loading) {
    return (
      <div className={pageClass}>
        <p className={styles.loading}>Загрузка…</p>
      </div>
    );
  }

  if (loadError || !home) {
    return (
      <div className={pageClass}>
        <p className={styles.errorState}>{loadError ?? "Домик не найден"}</p>
        <div className={styles.errorBack}>
          <Link href="/" className="ghost-btn">
            На главную
          </Link>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className={pageClass}>
        <div className={styles.success}>
          <h2 className={styles.successTitle}>Заявка отправлена</h2>
          <p className={styles.successText}>
            Мы получили вашу заявку на {home.title}
            <br />
            {formatDisplayDate(checkIn)} — {formatDisplayDate(checkOut)}
            <br />
            Свяжемся с вами в ближайшее время.
          </p>
          <Link href="/" className="primary-btn">
            На главную
          </Link>
        </div>
      </div>
    );
  }

  const photos = home.photos?.length ? home.photos : [];
  const mainPhoto = photos[activePhoto] ?? photos[0];
  const hasMultiplePhotos = photos.length > 1;

  function handlePrevPhoto() {
    setActivePhoto((i) => (i > 0 ? i - 1 : photos.length - 1));
  }

  function handleNextPhoto() {
    setActivePhoto((i) => (i < photos.length - 1 ? i + 1 : 0));
  }

  return (
    <div className={pageClass}>
      <div className={layoutClass}>
        <div>
          {mainPhoto && (
            <div className={styles.gallery}>
              <div className={styles.mainPhotoWrap}>
                <img src={mainPhoto} alt={home.title} className={styles.mainPhoto} />
                {hasMultiplePhotos && (
                  <>
                    <button
                      type="button"
                      className={`${styles.galleryNav} ${styles.galleryNavPrev}`}
                      onClick={handlePrevPhoto}
                      aria-label="Предыдущее фото"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className={`${styles.galleryNav} ${styles.galleryNavNext}`}
                      onClick={handleNextPhoto}
                      aria-label="Следующее фото"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>
              {hasMultiplePhotos && (
                <div className={styles.thumbs}>
                  {photos.map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className={`${styles.thumb} ${i === activePhoto ? styles.thumbActive : ""}`}
                      onClick={() => setActivePhoto(i)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          <p className={styles.eyebrow}>Бронирование</p>
          <h1 className={styles.title}>{home.title}</h1>
          <p className={styles.location}>
            {home.district}
            {home.village ? ` · ${home.village}` : ""}
          </p>
          {home.description && (
            <p className={styles.description}>{formatDescription(home.description)}</p>
          )}

          {home.amenities?.length > 0 && (
            <div className={styles.amenities}>
              {home.amenities.map((key) => (
                <span key={key} className={styles.amenity}>
                  {getAmenityLabel(key)}
                </span>
              ))}
            </div>
          )}
        </div>

        <aside className={sidebarClass}>
          <div className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(home.price_per_night)} ₽</span>
            <span className={styles.priceUnit}>/ ночь</span>
          </div>

          <p className={styles.summary}>
            <span className={checkIn && checkOut ? styles.summaryStrong : ""}>{dateSummary}</span>
            {totalPrice > 0 && (
              <>
                <br />
                <span className={styles.summaryStrong}>
                  Итого: {formatPrice(totalPrice)} ₽
                </span>
              </>
            )}
          </p>

          <p className={styles.sectionLabel}>
            Даты {calendarLoading ? "· загрузка…" : ""}
          </p>

          <BookingCalendar
            year={viewYear}
            month={viewMonth}
            unavailable={unavailable}
            maxBookableISO={calendarRange.maxBookableISO}
            checkIn={checkIn}
            checkOut={checkOut}
            canGoPrev={canGoPrev}
            canGoNext={canGoNext}
            onSelectDate={handleSelectDate}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
          />

          <p className={styles.hint}>
            Сначала выберите дату заезда, затем дату выезда. Бронирование доступно на 3 месяца вперёд.
          </p>

          <BookingForm
            guestName={guestName}
            guestPhone={guestPhone}
            guestEmail={guestEmail}
            guestCount={guestCount}
            maxGuests={home.max_guests}
            comment={comment}
            policyAccepted={policyAccepted}
            onChange={handleFormChange}
            onSubmit={handleSubmit}
            submitting={submitting}
            error={formError}
            disabled={!checkIn || !checkOut}
          />
        </aside>
      </div>
    </div>
  );
}

function nightsLabel(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 14) return "ночей";
  if (mod10 === 1) return "ночь";
  if (mod10 >= 2 && mod10 <= 4) return "ночи";
  return "ночей";
}


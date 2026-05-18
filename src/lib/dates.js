export function formatDateISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDateISO(str) {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function daysBetween(start, end) {
  const ms = parseDateISO(end) - parseDateISO(start);
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function eachDateInRange(fromISO, toISO) {
  const dates = [];
  let current = parseDateISO(fromISO);
  const end = parseDateISO(toISO);
  while (current < end) {
    dates.push(formatDateISO(current));
    current = addDays(current, 1);
  }
  return dates;
}

export function expandBookingRanges(bookings) {
  const set = new Set();
  for (const item of bookings) {
    const from = item.check_in ?? item.from ?? item.start;
    const to = item.check_out ?? item.to ?? item.end;
    if (!from || !to) continue;
    for (const d of eachDateInRange(from, to)) {
      set.add(d);
    }
  }
  return set;
}

export function monthStart(year, month) {
  return new Date(year, month, 1);
}

export function monthEnd(year, month) {
  return new Date(year, month + 1, 0);
}

const MONTH_NAMES = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

const WEEKDAY_LABELS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export function getMonthLabel(year, month) {
  return `${MONTH_NAMES[month]} ${year}`;
}

export function getWeekdayLabels() {
  return WEEKDAY_LABELS;
}

export function getCalendarDays(year, month) {
  const first = monthStart(year, month);
  const last = monthEnd(year, month);
  const startPad = (first.getDay() + 6) % 7;
  const days = [];

  for (let i = 0; i < startPad; i++) {
    days.push(null);
  }

  for (let d = 1; d <= last.getDate(); d++) {
    days.push(new Date(year, month, d));
  }

  return days;
}

export function isBeforeToday(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

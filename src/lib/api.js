import { expandBookingRanges } from "./dates.js";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    let message = `Ошибка ${res.status}`;
    try {
      const body = await res.json();
      message = body.error ?? body.message ?? message;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  if (res.status === 204) return null;

  const text = await res.text();
  if (!text) return null;
  return JSON.parse(text);
}

export function getHomes() {
  return request("/api/v1/homes");
}

export function normalizeHomesList(data) {
  if (Array.isArray(data)) return data;
  return data?.homes ?? data?.items ?? data?.data ?? [];
}

export function getHome(id) {
  return request(`/api/v1/homes/${id}`);
}

export function getHomeCalendar(id, from, to) {
  const params = new URLSearchParams({ from, to });
  return request(`/api/v1/homes/${id}/calendar?${params}`);
}

export function createBooking(payload) {
  return request("/api/v1/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function submitPartnerRequest(payload) {
  const res = await fetch("/api/partner-requests", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    let message = `Ошибка ${res.status}`;
    try {
      const body = await res.json();
      message = body.error ?? message;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  return res.json();
}

export function normalizeUnavailableDates(calendarData) {
  if (!calendarData) return new Set();

  if (Array.isArray(calendarData)) {
    return new Set(calendarData);
  }

  const set = new Set(
    calendarData.unavailable_dates ??
      calendarData.blocked_dates ??
      calendarData.dates ??
      calendarData.busy_dates ??
      [],
  );

  const periods =
    calendarData.booked_periods ?? calendarData.bookings ?? [];

  for (const date of expandBookingRanges(periods)) {
    set.add(date);
  }

  return set;
}

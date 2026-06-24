const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function phoneDigits(phone) {
  let digits = String(phone ?? "").replace(/\D/g, "");

  if (digits.length === 11 && digits.startsWith("8")) {
    digits = `7${digits.slice(1)}`;
  } else if (digits.length === 10) {
    digits = `7${digits}`;
  }

  return digits;
}

export function isValidPhone(phone) {
  const digits = phoneDigits(phone);
  return /^7\d{10}$/.test(digits);
}

export function isValidEmail(email) {
  const value = String(email ?? "").trim();
  return EMAIL_RE.test(value);
}

export function getPhoneError(phone) {
  const value = String(phone ?? "").trim();

  if (!value) {
    return "Укажите номер телефона";
  }

  if (!isValidPhone(value)) {
    return "Введите корректный номер телефона";
  }

  return null;
}

export function getEmailError(email, { required = false } = {}) {
  const value = String(email ?? "").trim();

  if (!value) {
    return required ? "Укажите email" : null;
  }

  if (!isValidEmail(value)) {
    return "Введите корректный email";
  }

  return null;
}

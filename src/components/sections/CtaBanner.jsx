"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "../ui/FadeIn.jsx";
import { images } from "../../constants/images.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import { submitPartnerRequest } from "../../lib/api.js";

export function CtaBanner() {
  const isMobile = useIsMobile();
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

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

    if (!phone.trim()) {
      setError("Укажите номер телефона");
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

  return (
    <>
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: isMobile ? 320 : 360,
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${images.cta})`,
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
          }}
        />
        <div style={{ position: "absolute", inset: 0, background: "rgba(10,22,15,0.76)" }} />
        <FadeIn
          className="cta-pad"
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            padding: isMobile ? "48px 24px" : "60px",
          }}
        >
          <div style={{ maxWidth: 600 }}>
            <h2
              style={{
                fontSize: isMobile ? "clamp(20px, 5.5vw, 28px)" : "clamp(22px, 3.2vw, 44px)",
                fontWeight: 800,
                color: "#fff",
                textTransform: "uppercase",
                letterSpacing: 0.5,
                lineHeight: 1.2,
                marginBottom: isMobile ? 16 : 20,
              }}
            >
              Станьте нашим партнёром
            </h2>
            <p
              style={{
                fontSize: isMobile ? 14 : 15,
                color: "rgba(255,255,255,0.72)",
                marginBottom: isMobile ? 32 : 38,
                lineHeight: 1.8,
              }}
            >
              Добавьте свой домик в каталог и находите новых гостей. Мы свяжемся с вами в течение дня.
            </p>
            <button
              type="button"
              onClick={openForm}
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "1.5px solid rgba(255,255,255,0.36)",
                borderRadius: 8,
                padding: isMobile ? "14px 24px" : "16px 40px",
                width: isMobile ? "100%" : "auto",
                fontFamily: "'Roboto Flex', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                color: "#fff",
                letterSpacing: 0.8,
                textTransform: "uppercase",
                cursor: "pointer",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                transition: "background 0.3s",
                boxSizing: "border-box",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.22)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.12)";
              }}
            >
              оставить заявку
            </button>
          </div>
        </FadeIn>
      </section>

      {formOpen && (
        <div
          role="presentation"
          onClick={closeForm}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: isMobile ? 16 : 24,
            background: "rgba(10, 22, 15, 0.72)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-form-title"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 440,
              background: "rgba(255, 255, 255, 0.14)",
              border: "1.5px solid rgba(255, 255, 255, 0.28)",
              borderRadius: 12,
              padding: isMobile ? "28px 22px" : "32px 28px",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow: "0 24px 64px rgba(0, 0, 0, 0.35)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 16,
                marginBottom: 24,
              }}
            >
              <h3
                id="partner-form-title"
                style={{
                  fontSize: isMobile ? 18 : 20,
                  fontWeight: 700,
                  color: "#fff",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  lineHeight: 1.3,
                }}
              >
                Заявка партнёра
              </h3>
              <button
                type="button"
                onClick={closeForm}
                disabled={submitting}
                aria-label="Закрыть"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.24)",
                  borderRadius: 8,
                  width: 36,
                  height: 36,
                  color: "#fff",
                  fontSize: 20,
                  lineHeight: 1,
                  cursor: submitting ? "not-allowed" : "pointer",
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>

            {success ? (
              <div>
                <p
                  style={{
                    color: "rgba(255,255,255,0.9)",
                    fontSize: 15,
                    lineHeight: 1.7,
                    marginBottom: 24,
                  }}
                >
                  Спасибо! Заявка отправлена — мы свяжемся с вами в течение дня.
                </p>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={closeForm}
                  style={{ width: "100%" }}
                >
                  Закрыть
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <label style={{ display: "block", marginBottom: 18 }}>
                  <span
                    style={{
                      display: "block",
                      marginBottom: 8,
                      fontSize: 12,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.78)",
                      textTransform: "uppercase",
                      letterSpacing: 0.6,
                    }}
                  >
                    ФИО
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Иванов Иван Иванович"
                    disabled={submitting}
                    style={inputStyle}
                  />
                </label>

                <label style={{ display: "block", marginBottom: 18 }}>
                  <span
                    style={{
                      display: "block",
                      marginBottom: 8,
                      fontSize: 12,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.78)",
                      textTransform: "uppercase",
                      letterSpacing: 0.6,
                    }}
                  >
                    Телефон <span style={{ color: "#ffb4a8" }}>*</span>
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 999 123-45-67"
                    required
                    disabled={submitting}
                    style={inputStyle}
                  />
                </label>

                <label style={{ display: "block", marginBottom: 22 }}>
                  <span
                    style={{
                      display: "block",
                      marginBottom: 8,
                      fontSize: 12,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.78)",
                      textTransform: "uppercase",
                      letterSpacing: 0.6,
                    }}
                  >
                    Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ivan@example.com"
                    disabled={submitting}
                    style={inputStyle}
                  />
                </label>

                {error && (
                  <p
                    style={{
                      color: "#ffb4a8",
                      fontSize: 13,
                      marginBottom: 16,
                      lineHeight: 1.5,
                    }}
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="primary-btn"
                  disabled={submitting}
                  style={{ width: "100%" }}
                >
                  {submitting ? "Отправляем…" : "Отправить заявку"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

const inputStyle = {
  width: "100%",
  background: "rgba(255,255,255,0.1)",
  border: "1.5px solid rgba(255,255,255,0.22)",
  borderRadius: 8,
  padding: "13px 14px",
  fontFamily: "'Roboto Flex', sans-serif",
  fontSize: 14,
  color: "#fff",
  outline: "none",
  boxSizing: "border-box",
};

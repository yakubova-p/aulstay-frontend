"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FadeIn } from "../ui/FadeIn.jsx";
import { getHomes, normalizeHomesList } from "../../lib/api.js";
import { images } from "../../constants/images.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";

function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU").format(value);
}

function homeLocation(home) {
  const parts = [home.village, home.district].filter(Boolean);
  return parts.join(" · ") || "Дагестан";
}

function homeImage(home) {
  return home.photos?.[0] ?? images.tour1;
}

export function ToursGrid() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [homes, setHomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getHomes();
        if (!cancelled) setHomes(normalizeHomesList(data));
      } catch (err) {
        if (!cancelled) {
          setError(err.message ?? "Не удалось загрузить домики");
          setHomes([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className="section-pad"
      style={{
        background: "#F7F7F5",
        padding: isMobile ? "56px 20px 64px" : "80px 52px 88px",
      }}
    >
      <FadeIn>
        <div style={{ marginBottom: isMobile ? 32 : 40, maxWidth: 1080, marginLeft: "auto", marginRight: "auto" }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: 3.5,
              color: "#1E3D2F",
              textTransform: "uppercase",
              marginBottom: 12,
              fontWeight: 600,
            }}
          >
            Домики
          </div>
          <h2
            style={{
              fontSize: isMobile ? 24 : "clamp(24px, 3vw, 38px)",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            ПОПУЛЯРНЫЕ ДОМИКИ
          </h2>
        </div>
      </FadeIn>

      {loading && (
        <p style={{ textAlign: "center", color: "#888", marginBottom: 48 }}>Загрузка…</p>
      )}

      {error && !loading && (
        <p style={{ textAlign: "center", color: "#8b2e2e", marginBottom: 48 }}>{error}</p>
      )}

      {!loading && !error && homes.length === 0 && (
        <p style={{ textAlign: "center", color: "#888", marginBottom: 48 }}>
          Пока нет доступных домиков
        </p>
      )}

      <div
        className="tours-grid"
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
          gap: isMobile ? 18 : 22,
          maxWidth: 1080,
          margin: "0 auto 48px",
        }}
      >
        {homes.map((home, i) => (
          <FadeIn key={home.id} delay={isMobile ? 0 : i * 0.08}>
            <Link
              href={`/homes/${home.id}`}
              className="tour-card"
              style={{
                height: isMobile ? 300 : 370,
                display: "block",
              }}
              onMouseEnter={() => setHoveredCard(home.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <img className="card-img" src={homeImage(home)} alt={home.title} />

              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background:
                    hoveredCard === home.id
                      ? "rgba(10,24,16,0.82)"
                      : "rgba(10,24,16,0.64)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  padding: isMobile ? "14px 16px 16px" : "16px 18px 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  transition: "background 0.35s ease",
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: isMobile ? 14 : 16,
                      fontWeight: 700,
                      color: "#fff",
                      letterSpacing: 0.2,
                      marginBottom: 3,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {home.title}
                  </div>
                  <div
                    style={{
                      fontSize: isMobile ? 11 : 12,
                      color: "rgba(255,255,255,0.6)",
                      fontWeight: 300,
                    }}
                  >
                    {homeLocation(home)}
                  </div>
                </div>

                <div
                  style={{
                    flexShrink: 0,
                    background: "rgba(255,255,255,0.15)",
                    border: "1px solid rgba(255,255,255,0.25)",
                    borderRadius: 8,
                    padding: isMobile ? "7px 14px" : "9px 18px",
                    fontSize: isMobile ? 13 : 14,
                    fontWeight: 700,
                    color: "#fff",
                    backdropFilter: "blur(6px)",
                    letterSpacing: 0.3,
                  }}
                >
                  {formatPrice(home.price_per_night)} ₽
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.2}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            type="button"
            className="primary-btn"
            style={isMobile ? { width: "100%", maxWidth: 400 } : {}}
          >
            смотреть больше
          </button>
        </div>
      </FadeIn>
    </section>
  );
}

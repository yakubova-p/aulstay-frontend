import { useState } from "react";
import { FadeIn } from "../ui/FadeIn.jsx";
import { destinations } from "../../data/destinations.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";

export function ToursGrid() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const isMobile = useIsMobile();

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
            Направления
          </div>
          <h2
            style={{
              fontSize: isMobile ? 24 : "clamp(24px, 3vw, 38px)",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            ПОПУЛЯРНЫЕ МАРШРУТЫ
          </h2>
        </div>
      </FadeIn>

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
        {destinations.map((d, i) => (
          <FadeIn key={d.id} delay={isMobile ? 0 : i * 0.08}>
            <div
              className="tour-card"
              style={{ height: isMobile ? 300 : 370 }}
              onMouseEnter={() => setHoveredCard(d.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <img className="card-img" src={d.img} alt={d.name} />

              {/* <div
                style={{
                  position: "absolute",
                  top: isMobile ? 12 : 14,
                  right: isMobile ? 12 : 14,
                  background: "rgba(255,255,255,0.92)",
                  backdropFilter: "blur(10px)",
                  borderRadius: 8,
                  padding: isMobile ? "5px 10px" : "5px 11px",
                  display: "flex",
                  alignItems: "center",
                  gap: isMobile ? 5 : 6,
                  boxShadow: "0 2px 14px rgba(0,0,0,0.18)",
                }}
              >
                <svg
                  width={isMobile ? 12 : 13}
                  height={isMobile ? 12 : 13}
                  viewBox="0 0 24 24"
                  fill="#F59E0B"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span
                  style={{
                    fontSize: isMobile ? 12 : 13,
                    fontWeight: 700,
                    color: "#1a1a1a",
                  }}
                >
                  {d.rating.toFixed(1)}
                </span>
              </div> */}

              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background:
                    hoveredCard === d.id ? "rgba(10,24,16,0.82)" : "rgba(10,24,16,0.64)",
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
                    {d.name}
                  </div>
                  <div
                    style={{
                      fontSize: isMobile ? 11 : 12,
                      color: "rgba(255,255,255,0.6)",
                      fontWeight: 300,
                    }}
                  >
                    {d.sub}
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
                  {d.price}
                </div>
              </div>
            </div>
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

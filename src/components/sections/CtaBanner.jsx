import { FadeIn } from "../ui/FadeIn.jsx";
import { images } from "../../constants/images.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";

export function CtaBanner() {
  const isMobile = useIsMobile();

  return (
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
            ГОТОВ К СВОЕМУ ПЕРВОМУ ГОРНОМУ ПОХОДУ?
          </h2>
          <p
            style={{
              fontSize: isMobile ? 14 : 15,
              color: "rgba(255,255,255,0.72)",
              marginBottom: isMobile ? 32 : 38,
              lineHeight: 1.8,
            }}
          >
            Оставь заявку — свяжемся в течение дня и подберём идеальный маршрут
          </p>
          <button
            type="button"
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1.5px solid rgba(255,255,255,0.36)",
              borderRadius: 8,
              padding: isMobile ? "14px 24px" : "16px 40px",
              width: isMobile ? "100%" : "auto",
              fontFamily: "'Montserrat', sans-serif",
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
            Записаться на консультацию →
          </button>
        </div>
      </FadeIn>
    </section>
  );
}

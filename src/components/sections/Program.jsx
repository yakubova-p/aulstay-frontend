import { FadeIn } from "../ui/FadeIn.jsx";
import { PROGRAM_DAYS } from "../../data/program.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";

export function Program() {
  const isMobile = useIsMobile();

  return (
    <section
      className="section-pad"
      style={{
        background: "#F7F7F5",
        padding: isMobile ? "56px 20px" : "90px 60px",
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ marginBottom: isMobile ? 44 : 52 }}>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 3.5,
                color: "#1E3D2F",
                textTransform: "uppercase",
                marginBottom: isMobile ? 12 : 16,
                fontWeight: 600,
              }}
            >
              Программа
            </div>
            <h2
              style={{
                fontSize: isMobile ? 24 : "clamp(24px, 3vw, 40px)",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              КАК ПРОХОДИТ ТУР
            </h2>
          </div>
        </FadeIn>

        <div
          className="program-grid"
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)",
            gap: isMobile ? 16 : 24,
          }}
        >
          {PROGRAM_DAYS.map((p, i) => (
            <FadeIn key={p.day} delay={isMobile ? 0 : i * 0.12}>
              <div className="program-card">
                <div
                  style={{
                    fontSize: isMobile ? 10 : 11,
                    color: "#1E3D2F",
                    fontWeight: 700,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    marginBottom: isMobile ? 14 : 16,
                  }}
                >
                  {p.day}
                </div>
                <h3
                  style={{
                    fontSize: isMobile ? 15 : 16,
                    fontWeight: 700,
                    marginBottom: isMobile ? 10 : 12,
                    lineHeight: 1.35,
                    textTransform: "uppercase",
                    letterSpacing: 0.3,
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.85 }}>{p.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

import { FadeIn } from "../ui/FadeIn.jsx";
import { useIsMobile } from "../../hooks/useIsMobile.js";

const STATS = [
  { num: "10+", label: "лет в горах" },
  { num: "200+", label: "маршрутов" },
  { num: "98%", label: "довольных клиентов" },
  { num: "1200", label: "участников" },
];

export function Stats() {
  const isMobile = useIsMobile();

  return (
    <section style={{ background: "#1E3D2F", padding: isMobile ? "48px 20px" : "56px 60px" }}>
      <div
        className="stats-grid"
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)",
        }}
      >
        {STATS.map((s, i) => (
          <FadeIn key={s.label} delay={i * 0.1}>
            <div
              style={{
                textAlign: "center",
                padding: isMobile ? "16px 8px" : "8px 0",
                borderRight: !isMobile && i < 3 ? "1px solid rgba(255,255,255,0.11)" : "none",
                borderBottom: isMobile && i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none",
              }}
            >
              <div
                style={{
                  fontSize: isMobile ? 36 : 44,
                  fontWeight: 800,
                  color: "#fff",
                  letterSpacing: isMobile ? -1 : -1.5,
                  marginBottom: 6,
                }}
              >
                {s.num}
              </div>
              <div
                style={{
                  fontSize: isMobile ? 11 : 12,
                  color: "rgba(255,255,255,0.45)",
                  letterSpacing: 0.4,
                  textTransform: "uppercase",
                }}
              >
                {s.label}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

import { images } from "../../constants/images.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";

export function Hero() {
  const isMobile = useIsMobile();

  return (
    <section
      style={{
        position: "relative",
        height: isMobile ? "85vh" : "100vh",
        minHeight: isMobile ? 520 : 500,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${images.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center 25%",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(8,18,12,0.38) 0%, rgba(8,18,12,0.2) 40%, rgba(8,18,12,0.65) 100%)",
        }}
      />
      <div
        className="hero-text"
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: isMobile ? "0 24px 56px" : "0 60px 60px",
          animation: "heroFadeUp 1s 0.2s ease both",
        }}
      >
        <h1
          style={{
            fontSize: isMobile ? "clamp(17px, 7vw, 22px)" : "clamp(28px, 3.8vw, 50px)",
            fontWeight: 800,
            color: "#fff",
            textTransform: "uppercase",
            letterSpacing: isMobile ? 0.5 : 1.2,
            lineHeight: 1.18,
            maxWidth: 680,
            textShadow: "0 2px 32px rgba(0,0,0,0.45)",
          }}
        >
          {/* ПОЧУВСТВУЙТЕ НАСТОЯЩИЙ ДАГЕСТАН
          {isMobile ? " " : <br />} */}
          УЮТНЫЕ ДОМИКИ ПО ВСЕМУ ДАГЕСТАНУ
        </h1>
      </div>
    </section>
  );
}

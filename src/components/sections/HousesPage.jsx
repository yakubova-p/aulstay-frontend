"use client";

import { FadeIn } from "../ui/FadeIn.jsx";
import { HousesList } from "./HousesList.jsx";
import { useIsMobile } from "../../hooks/useIsMobile.js";

export default function HousesPage() {
  const isMobile = useIsMobile();

  return (
    <section
      className="section-pad"
      style={{
        background: "#F7F7F5",
        padding: isMobile ? "96px 20px 64px" : "120px 52px 88px",
        minHeight: "60vh",
      }}
    >
      <FadeIn>
        <div
          style={{
            marginBottom: isMobile ? 32 : 48,
            maxWidth: 1080,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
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
            Каталог
          </div>
          <h1
            style={{
              fontSize: isMobile ? 28 : "clamp(28px, 3.5vw, 44px)",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            Все домики
          </h1>
        </div>
      </FadeIn>

      <HousesList />
    </section>
  );
}

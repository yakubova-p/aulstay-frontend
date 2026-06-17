"use client";

import Link from "next/link";
import { FadeIn } from "../ui/FadeIn.jsx";
import { HousesList } from "./HousesList.jsx";
import { useIsMobile } from "../../hooks/useIsMobile.js";

const PREVIEW_LIMIT = 6;

export function ToursGrid() {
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

      <div style={{ marginBottom: 48 }}>
        <HousesList limit={PREVIEW_LIMIT} />
      </div>

      <FadeIn delay={0.2}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Link
            href="/houses"
            className="primary-btn"
            style={{
              display: "inline-block",
              textAlign: "center",
              textDecoration: "none",
              ...(isMobile ? { width: "100%", maxWidth: 400 } : {}),
            }}
          >
            смотреть больше
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}

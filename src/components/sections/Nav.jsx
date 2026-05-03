import { useState, useEffect } from "react";
import { NAV_ITEMS } from "../../data/navigation.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import { images } from "../../constants/images.js";
import Link from 'next/link'

export function Nav({ scrolled }) {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const barSolid = scrolled || menuOpen;

  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile || !menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMobile, menuOpen]);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        animation: "navIn 0.5s ease both",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: isMobile ? "0 20px" : "0 52px",
          height: isMobile ? 64 : 66,
          background: barSolid ? "rgba(12,26,18,0.96)" : "transparent",
          backdropFilter: barSolid ? "blur(20px)" : "none",
          WebkitBackdropFilter: barSolid ? "blur(20px)" : "none",
          borderBottom: scrolled && !menuOpen ? "1px solid rgba(255,255,255,0.06)" : "none",
          transition: "background 0.4s ease, backdrop-filter 0.4s ease",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", maxWidth: "200px", gap: isMobile ? 10 : 12 }}>
          <img
              src={images.logo}
              alt="Гид"
              style={{ width: "33%", height: "100%",  objectFit: "cover" }}
            /> 
          <span
            style={{
              fontSize: isMobile ? 13 : 14,
              fontWeight: 700,
              color: "#fff",
              letterSpacing: 2.5,
              textTransform: "uppercase",
              marginBottom: "-1px",
            }}
          >
            
            aulstay
          </span>
        </div>

        {!isMobile && (
          <div style={{ display: "flex", gap: 30 }}>
            {NAV_ITEMS.map((item) => (
              <Link    key={item.href}
              href={item.href}  className="nav-btn">
                 {item.name}
              </Link>
            ))}
          </div>
        )}
      
        {isMobile ? (
          <button
            type="button"
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        ) : (
          <button type="button" className="primary-btn" style={{ padding: "10px 22px", fontSize: 12 }}>
            Забронировать
          </button>
        )}
      </div>

      {isMobile && menuOpen && (
        <div
          style={{
            background: "rgba(10,22,15,0.97)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            animation: "menuSlide 0.25s ease both",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
         {NAV_ITEMS.map((item) => (
  <Link
    key={item.href}
    href={item.href}
    className="mobile-nav-link"
    onClick={() => setMenuOpen(false)}
  >
    {item.name}
  </Link>
))}
          <div style={{ padding: "16px 24px 20px" }}>
            <button type="button" className="primary-btn" style={{ width: "100%" }}>
              Забронировать
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

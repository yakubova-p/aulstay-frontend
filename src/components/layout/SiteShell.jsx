"use client";

import { useScrollPast } from "../../hooks/useScrollPast.js";
import { Nav } from "../sections/Nav.jsx";
import { Footer } from "../sections/Footer.jsx";

export function SiteShell({ children }) {
  const scrolled = useScrollPast();

  return (
    <div
      id="__travel_root__"
      style={{
        fontFamily: "'Montserrat', sans-serif",
        background: "#F7F7F5",
        color: "#1a1a1a",
        overflowX: "hidden",
        minHeight: "100vh",
      }}
    >
      <Nav scrolled={scrolled} />
      {children}
      <Footer />
    </div>
  );
}

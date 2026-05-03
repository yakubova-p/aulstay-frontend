"use client";

import { useScrollPast } from "./hooks/useScrollPast.js";
import { Nav } from "./components/sections/Nav.jsx";
import { Hero } from "./components/sections/Hero.jsx";
import { ToursGrid } from "./components/sections/ToursGrid.jsx";
import About from "./components/sections/About";
import { Stats } from "./components/sections/Stats.jsx";
import { Program } from "./components/sections/Program.jsx";
import { CtaBanner } from "./components/sections/CtaBanner.jsx";
import { Footer } from "./components/sections/Footer.jsx";
import "./styles/global.css";

export default function App() {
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
      <Hero />
      <ToursGrid />
      <About />
      <Stats />
      <Program />
      <CtaBanner />
      <Footer />
    </div>
  );
}

"use client";

import { Hero } from "./components/sections/Hero.jsx";
import { ToursGrid } from "./components/sections/ToursGrid.jsx";
import About from "./components/sections/About";
import { Stats } from "./components/sections/Stats.jsx";
import { Program } from "./components/sections/Program.jsx";
import { CtaBanner } from "./components/sections/CtaBanner.jsx";

export default function App() {
  return (
    <>
      <Hero />
      <ToursGrid />
      <About />
      <Stats />
      <Program />
      <CtaBanner />
    </>
  );
}

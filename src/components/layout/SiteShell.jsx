"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useScrollPast } from "../../hooks/useScrollPast.js";
import { Nav } from "../sections/Nav.jsx";
import { Footer } from "../sections/Footer.jsx";
import styles from "./SiteShell.module.css";

export function SiteShell({ children }) {
  const scrolled = useScrollPast();
  const footerRef = useRef(null);
  const [footerHeight, setFooterHeight] = useState(0);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer) return undefined;

    const updateHeight = () => setFooterHeight(footer.offsetHeight);

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  return (
    <div id="__travel_root__" className={styles.root}>
      <Nav scrolled={scrolled} />
      <main
        className={styles.main}
        style={{ marginBottom: footerHeight }}
      >
        {children}
      </main>
      <Footer ref={footerRef} />
    </div>
  );
}

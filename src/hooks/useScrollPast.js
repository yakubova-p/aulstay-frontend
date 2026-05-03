import { useState, useEffect } from "react";

const THRESHOLD = 50;

function currentScrollTop() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return 0;
  }

  const root = document.getElementById("__travel_root__");
  const win =
    window.scrollY ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0;
  const inner = root?.scrollTop ?? 0;
  return Math.max(win, inner);
}

/**
 * Скролл страницы (window) или вложенного контейнера #__travel_root__,
 * если у него overflow-y и реально скроллится.
 */
export function useScrollPast() {
  // Keep initial render identical on server and client to avoid hydration mismatch.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return undefined;
    }

    const root = document.getElementById("__travel_root__");
    const onScroll = () => setScrolled(currentScrollTop() > THRESHOLD);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (root) root.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (root) root.removeEventListener("scroll", onScroll);
    };
  }, []);

  return scrolled;
}

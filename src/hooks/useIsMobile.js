"use client";

import { useState, useEffect } from "react";
import { MOBILE_MAX_PX } from "../constants/breakpoints.js";

const QUERY = `(max-width: ${MOBILE_MAX_PX}px)`;

export function useIsMobile() {
  // Keep initial render identical on server and client to avoid hydration mismatch.
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

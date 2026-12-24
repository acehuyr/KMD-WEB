"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Weighted, smooth wheel scrolling, as on the reference site. Lenis
 * follows prefers-reduced-motion by itself (scroll then tracks the wheel
 * 1:1), handles in-page anchor links, and leaves nested scroll areas
 * (the photo viewer, the menu, the row of rooms on touch) to scroll natively.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      anchors: true, // the header is allowed for by scroll-padding-top in globals.css
      stopInertiaOnNavigate: true,
      allowNestedScroll: true,
    });
    return () => lenis.destroy();
  }, []);

  return null;
}

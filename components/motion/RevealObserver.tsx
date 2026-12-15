"use client";

import { useEffect } from "react";

/**
 * Reveals [data-reveal] elements once, as they reach the lower fifth of the
 * screen. The hiding itself lives in CSS and only applies when scripts run
 * and the reader allows motion, so nothing is ever stuck invisible.
 * Mounted by app/template.tsx, so it runs again after every navigation.
 */
export function RevealObserver() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return null;
}

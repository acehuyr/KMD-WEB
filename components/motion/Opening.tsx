"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { preload } from "react-dom";

const LOGO = "/brand/kmd-logo-light.png";

/**
 * The opening: the logo's roof is drawn, its window lights up, the name
 * rises, and the curtain lifts off the page. It plays on arriving at the
 * homepage, not on moving around the site, on Back, or under reduced motion
 * (the script in app/layout.tsx decides, by adding the "opening" class).
 * Any scroll, tap or key skips to the end. The timing is all CSS, so a slow
 * script can never leave the curtain down.
 */
export function Opening() {
  const pathname = usePathname();
  const [arrivedHome] = useState(pathname === "/");
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!arrivedHome) return;
    const skip = () => ref.current?.getAnimations({ subtree: true }).forEach((animation) => animation.finish());
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, skip, { once: true, passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, skip));
  }, [arrivedHome]);

  if (!arrivedHome || done) return null;
  preload(LOGO, { as: "image", fetchPriority: "high" });

  return (
    <div ref={ref} className="opening" aria-hidden="true" onAnimationEnd={(event) => {
      if (event.target !== event.currentTarget) return;
      // Headings on later pages must not wait for a curtain that has gone.
      document.documentElement.classList.remove("opening-on");
      setDone(true);
    }}>
      {/* The supplied logo, uncovered by a mask that follows its own shapes. */}
      <svg viewBox="0 0 505 353" focusable="false">
        <mask id="opening-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="505" height="353">
          <path className="opening-roof" pathLength={1} d="M76 158 L246 34 L416 158" />
          <path className="opening-chimney" pathLength={1} d="M325 98 V0" />
          <g className="opening-window">
            <rect x="221" y="89" width="23" height="23" /><rect x="247" y="89" width="23" height="23" />
            <rect x="221" y="114" width="23" height="23" /><rect x="247" y="114" width="23" height="23" />
          </g>
          <rect className="opening-name" x="0" y="160" width="505" height="134" />
          <rect className="opening-line" x="0" y="312" width="505" height="41" />
        </mask>
        <image href={LOGO} width="505" height="353" mask="url(#opening-mask)" />
      </svg>
    </div>
  );
}

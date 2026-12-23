"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SITE_CONTACT, SITE_CONTACT_MAPS_HREF, SITE_CONTACT_MAP_EMBED_SRC } from "@/content/contact";

/**
 * Where the office is. The map comes from Google, which receives the
 * visitor's IP address and may set cookies, so nothing is requested from
 * Google until the visitor asks for it (see app/privacy/page.tsx).
 */
export function OfficeMap() {
  const [shown, setShown] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // The button that had focus is gone once the map shows, so move focus to the map.
  useEffect(() => { if (shown) frame.current?.focus({ preventScroll: true }); }, [shown]);

  return (
    <section aria-labelledby="office-map-heading" className="wrapper office">
      <div className="office-copy">
        <h2 id="office-map-heading" className="heading">Visit the office in Santacruz West.</h2>
        <address className="body-copy not-italic">
          {SITE_CONTACT.officeLines.map((line) => <span key={line} className="block">{line}</span>)}
        </address>
        <a href={SITE_CONTACT_MAPS_HREF} target="_blank" rel="noopener noreferrer" className="text-link">Get directions in Google Maps</a>
      </div>
      <div className="office-map">
        {shown ? (
          <iframe
            ref={frame}
            src={SITE_CONTACT_MAP_EMBED_SRC}
            title="Map showing the KMD Interiors Pvt. Ltd. office at Rizvi Park, Santacruz West, Mumbai"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="office-map-ask">
            <button type="button" className="button-outline" onClick={() => setShown(true)}>Show the map</button>
            <p className="note">The map loads from Google, which will receive your IP address and may set cookies. More in our <Link href="/privacy#cookies-and-maps" className="text-link">privacy policy</Link>.</p>
          </div>
        )}
      </div>
    </section>
  );
}

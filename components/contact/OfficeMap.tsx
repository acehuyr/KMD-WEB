import { BrandMark } from "@/components/layout/Logo";
import { SITE_CONTACT, SITE_CONTACT_MAPS_HREF, SITE_CONTACT_MAP_EMBED_SRC } from "@/content/contact";

/**
 * Where the office is. Google Maps can't show KMD's name on the pin until
 * KMD has a Google Business Profile (see SITE_CONTACT_MAP_EMBED_SRC), so
 * the name and address sit under the map instead.
 */
export function OfficeMap() {
  return (
    <section aria-labelledby="office-map-heading" className="wrapper pb-[var(--space-section)]">
      <div className="office-map">
        <iframe
          src={SITE_CONTACT_MAP_EMBED_SRC}
          title="Map showing the KMD Interiors Pvt. Ltd. office at Rizvi Park, Santacruz West, Mumbai"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="office-map-card">
        <BrandMark />
        <div>
          <h2 id="office-map-heading" className="subheading">You can visit our office in Santacruz West.</h2>
          <address className="note not-italic">
            {SITE_CONTACT.officeLines.map((line) => <span key={line} className="block">{line}</span>)}
          </address>
        </div>
        <a href={SITE_CONTACT_MAPS_HREF} target="_blank" rel="noopener noreferrer" className="button-outline">Open in Google Maps</a>
      </div>
    </section>
  );
}

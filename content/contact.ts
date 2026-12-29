export type SiteContact = {
  phoneDisplay: string;
  phoneTel: string;
  email: string;
  /** Address as separate lines, for display. */
  addressLines: string[];
  /** The same address without the company name, for places that set the name on its own (the map card). */
  officeLines: string[];
  /** Single-line form, for meta tags. */
  addressSingleLine: string;
  /** The same address in parts, for search engines (lib/structured-data.ts). */
  postalAddress: { streetAddress: string; addressLocality: string; addressCountry: string };
  /** wa.me expects digits only (no "+"). See the note below. */
  whatsappNumber: string;
};

/**
 * The site's single verified contact record (not a list) — used by the
 * Contact page, Footer, mobile nav and the homepage's final CTA. Edit
 * once here to update it everywhere.
 *
 * Phone and address match the live site's Contact Us page and its header
 * bar. The address was previously only the neighbourhood ("Santacruz
 * West, Mumbai") — it now carries the full office address as published,
 * with capitalisation and spacing tidied. The email is the company's
 * Google Workspace mailbox, which also receives the Contact form's
 * enquiries (ENQUIRY_TO_EMAIL).
 *
 * whatsappNumber is still an assumption: it reuses the verified phone
 * number because no distinct WhatsApp number is published anywhere on the
 * live site. [CONFIRM: whatsapp number] before launch.
 */
const OFFICE_LINES = ["Office No. 23, I Wing", "Rizvi Park, Khira Nagar", "Santacruz West, Mumbai"];

export const SITE_CONTACT: SiteContact = {
  phoneDisplay: "+91 86209 20489",
  phoneTel: "+918620920489",
  email: "info@kmdinterior.com",
  addressLines: ["KMD Interiors Pvt. Ltd.", ...OFFICE_LINES],
  officeLines: OFFICE_LINES,
  addressSingleLine:
    "KMD Interiors Pvt. Ltd., Office No. 23, I Wing, Rizvi Park, Khira Nagar, Santacruz West, Mumbai",
  // No PIN code is published on the site. [CONFIRM: PIN code], then add it to OFFICE_LINES and here as postalCode.
  postalAddress: {
    streetAddress: "Office No. 23, I Wing, Rizvi Park, Khira Nagar, Santacruz West",
    addressLocality: "Mumbai",
    addressCountry: "IN",
  },
  whatsappNumber: "918620920489",
};

/**
 * KMD's Google Maps listing ("KMD Interior", Rizvi Park), by its permanent
 * Google id, so it opens on KMD itself with its name, rating and reviews
 * and keeps working if the listing's name or address is edited.
 */
const GOOGLE_LISTING_ID = "10554914163901941167";

export const SITE_CONTACT_MAPS_HREF = `https://www.google.com/maps?cid=${GOOGLE_LISTING_ID}`;

/** The same listing as an embedded map, for the Contact page. */
export const SITE_CONTACT_MAP_EMBED_SRC = `https://maps.google.com/maps?cid=${GOOGLE_LISTING_ID}&z=17&hl=en&output=embed`;

export const SITE_CONTACT_WHATSAPP_HREF = `https://wa.me/${SITE_CONTACT.whatsappNumber}`;

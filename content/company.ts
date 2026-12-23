/**
 * Core company facts, all sourced from the live site at kmdinterior.com
 * (Home / About Us / Services / Our Expertise pages, audited Sept 2026).
 *
 * Wording has been tightened for readability — the original copy is
 * grammatically rough — but no factual claim here goes beyond what the
 * live site states. Nothing in this file is inferred or invented.
 */

/** What KMD does and where, in one line, for the footer. */
export const COMPANY_FOOTER_NOTE =
  "Interior design, turnkey contracting and carpentry, made in our own factory in Kandivali West, Mumbai.";

/**
 * The About story. Every claim (11 years, turnkey contracting, carpentry
 * as the firm's origin, modern and traditional interiors) comes from the
 * live site or the 2026 company profile. Slogans and unsupported claims
 * from the live site ("most reliable", "dreams into reality") are left out.
 */
export const COMPANY_STORY: string[] = [
  "KMD began as a carpentry firm. Over 11 years it has grown into a full interior contractor that takes on turnkey projects, from the first drawings to handover.",
  "The carpentry has stayed in our own hands. Wardrobes, partitions and furniture are made in our factory by our own craftsmen, then fitted on site by the same company.",
  "We build modern and traditional interiors, from our own designs or from drawings by your architect or designer.",
];

/**
 * Figures from KMD's 2026 company profile (pages 2 and 8), supplied by the
 * client. They replace the older live-site counters (200+ projects, 80+
 * clients, 60+ team members), which the profile contradicts.
 */
export const COMPANY_FACTS: { label: string; value: string }[] = [
  { label: "In business", value: "Over 11 years" },
  { label: "Office", value: "Santacruz West, Mumbai" },
  { label: "Factory", value: "14,000 sq ft in Kandivali West, Mumbai" },
  { label: "Craftsmen", value: "More than 200 of our own" },
  { label: "Projects delivered", value: "More than 100" },
  { label: "Clients", value: "More than 50" },
];

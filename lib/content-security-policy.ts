/**
 * What the browser may load and run on each page.
 *
 * Scripts: only ones carrying this request's one-time code (nonce), and
 * scripts those load. Next.js puts the code on its own scripts; anything
 * injected into a page has no way to know it, so the browser refuses it.
 * Styles may be inline, because React sets sizes and delays as style
 * attributes. The only outside site allowed is Google Maps, in a frame,
 * after the visitor asks for the map.
 */
export function pagePolicy(nonce: string): string {
  // React needs eval for its error messages in development only.
  const evalInDev = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";
  return [
    "default-src 'none'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${evalInDev}`,
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "frame-src https://maps.google.com https://www.google.com",
    "form-action 'self'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
  ].join("; ");
}

/** The offline page (lib/offline-page.ts) has no scripts at all. */
export const OFFLINE_POLICY = [
  "default-src 'none'",
  "style-src 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self'",
  "form-action 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
].join("; ");

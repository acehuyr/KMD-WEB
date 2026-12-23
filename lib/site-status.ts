/**
 * Maintenance switch for the whole site.
 *
 * While the site is offline, proxy.ts answers every page request with the
 * offline page (lib/offline-page.ts) and an HTTP 503, so visitors see a
 * holding page and search engines know the outage is temporary.
 *
 * The site is online by default. To take it offline, set the SITE_OFFLINE
 * environment variable to "true" on the host (Vercel → Settings →
 * Environment Variables) and redeploy; no code change is needed. Remove
 * the variable, or set it to "false", and redeploy to bring it back.
 */
const SITE_OFFLINE_DEFAULT = false;

export function isSiteOffline(): boolean {
  const override = process.env.SITE_OFFLINE?.trim().toLowerCase();
  if (override === "true") return true;
  if (override === "false") return false;
  return SITE_OFFLINE_DEFAULT;
}

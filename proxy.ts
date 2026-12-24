import { NextResponse, type NextRequest } from "next/server";
import { OFFLINE_POLICY, pagePolicy } from "@/lib/content-security-policy";
import { renderOfflinePage } from "@/lib/offline-page";
import { isSiteOffline } from "@/lib/site-status";

/**
 * Every page goes out with a policy that lets only the site's own scripts
 * run (lib/content-security-policy.ts). Next.js reads the policy from the
 * request to mark its scripts with the same one-time code.
 *
 * Maintenance mode: while lib/site-status.ts says the site is offline,
 * every page request — and every form submission — gets the offline page
 * with a 503 and a Retry-After header, which tells search engines the
 * outage is temporary so existing rankings are kept.
 *
 * Static files (scripts, styles, images, fonts) are excluded by the
 * matcher so the offline page's own logo and photograph still load.
 */
export function proxy(request: NextRequest) {
  if (!isSiteOffline()) {
    const nonce = btoa(crypto.randomUUID());
    const policy = pagePolicy(nonce);
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-nonce", nonce);
    requestHeaders.set("Content-Security-Policy", policy);
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.headers.set("Content-Security-Policy", policy);
    return response;
  }

  return new NextResponse(renderOfflinePage(), {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": OFFLINE_POLICY,
      "Cache-Control": "no-store",
      "Retry-After": "3600",
    },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|.*\\.(?:png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|txt|xml|webmanifest)$).*)",
  ],
};

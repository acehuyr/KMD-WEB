import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The rules on what may load and run are per request, in proxy.ts.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
    ];
  },
  // Pages of the old WordPress site that Google still lists or people may have
  // saved. Its demo posts (Latin filler text) are left as "not found", so that
  // search engines drop them.
  async redirects() {
    const moved: Record<string, string> = {
      "/contact-us": "/contact",
      "/about-us": "/about",
      "/gallery": "/projects",
      "/projects-:style(\\d-columns.*)": "/projects",
      "/services": "/#services",
      "/services-page-:number(\\d+)": "/#services",
      "/our-services": "/#services",
      "/our-expertise": "/#services",
      "/expertise": "/#services",
      "/process": "/#process",
      "/home": "/",
    };
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  images: {
    /**
     * Next.js 16 defaults this to `[75]`, and the `quality` prop is
     * rejected unless the value is on this list — so without it every
     * photograph on the site was re-encoded down to quality 75 at request
     * time, no matter how carefully the source file was prepared.
     *
     * KMD's photography is the product and the source files are only
     * ~1080–1280px wide (that is genuinely all that exists — see
     * MIGRATION-NOTES.md), so there are no spare pixels to trade away.
     * 90 is used by components/ui/Photo.tsx; 75 stays allowed for any
     * non-critical image added later.
     */
    qualities: [75, 90],
  },
  experimental: {
    serverActions: {
      // The careers form uploads CVs of up to 4 MB (lib/cv-upload.ts);
      // the default limit is 1 MB. 4.5 MB is also Vercel's own ceiling.
      bodySizeLimit: "4.5mb",
    },
  },
};

export default nextConfig;

import type { Metadata } from "next";
import { headers } from "next/headers";
import { Marcellus, Mulish } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Opening } from "@/components/motion/Opening";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/page-metadata";
import { businessGraph } from "@/lib/structured-data";
import "./globals.css";

// Chosen by the client from three previews: Marcellus, lettering based on
// Roman carved inscriptions (it suits stone, marble and joinery), for
// headings, and Mulish, a plain sans that stays readable at small sizes.
const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

const SITE_TITLE = "KMD Interiors Pvt. Ltd. | Interior design and contracting in Mumbai";

const SITE_DESCRIPTION =
  "KMD Interiors Pvt. Ltd. designs, makes and finishes luxury interiors from its own factory in Mumbai: interior design, turnkey contracting and custom carpentry, delivered by one team for over 11 years.";

/**
 * SITE_URL (lib/page-metadata.ts) is the domain the new site will replace
 * the current one on. [CONFIRM: change this if the redesign launches on a different
 * domain] — relative OG image URLs are resolved against it.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | KMD Interiors Pvt. Ltd.",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "KMD Interiors Pvt. Ltd.",
    locale: "en_IN",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/projects/lounge-brass-chandelier.webp",
        width: 2048,
        height: 1536,
        alt: "Lounge with a pale linen sectional, burgundy tub chairs and a brass ring chandelier, against textured stone walls and a polished marble floor",
      },
    ],
  },
};

// Marks that scripts run, and whether to play the opening (components/motion/
// Opening.tsx): only on arriving at the homepage itself, with motion allowed.
const ARRIVAL_SCRIPT = `(function(){var c=document.documentElement.classList,n=performance.getEntriesByType("navigation")[0];c.add("js");if(location.pathname==="/"&&!location.hash&&!(n&&n.type==="back_forward")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)c.add("opening-on")})()`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Scripts run only with this request's one-time code (proxy.ts). Reading it
  // here also makes every page render per request, which the code depends on.
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    // suppressHydrationWarning: the inline script adds the "js" class before React hydrates.
    <html lang="en" className={`${marcellus.variable} ${mulish.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        {/* Animated layouts apply only once this class is set, so the page reads fine without scripts. A plain
            inline script, because next/script would run it after the first paint and the page would shift. */}
        <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: ARRIVAL_SCRIPT }} />
        <Opening />
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <JsonLd data={businessGraph()} />
        <SmoothScroll />
      </body>
    </html>
  );
}

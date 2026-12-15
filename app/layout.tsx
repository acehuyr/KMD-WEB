import type { Metadata } from "next";
import { Marcellus, Mulish } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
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

const SITE_DESCRIPTION =
  "KMD Interiors Pvt. Ltd. designs, makes and finishes luxury interiors from its own factory in Mumbai: interior design, turnkey contracting and custom carpentry, delivered by one team for over 11 years.";

/**
 * metadataBase is the domain the new site will replace the current one
 * on. [CONFIRM: change this if the redesign launches on a different
 * domain] — relative OG image URLs are resolved against it.
 */
export const metadata: Metadata = {
  metadataBase: new URL("https://kmdinterior.com"),
  title: {
    default: "KMD Interiors Pvt. Ltd. — Interior Design & Turnkey Contracting, Mumbai",
    template: "%s | KMD Interiors Pvt. Ltd.",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "KMD Interiors Pvt. Ltd.",
    locale: "en_IN",
    title: "KMD Interiors Pvt. Ltd. — Interior Design & Turnkey Contracting, Mumbai",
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script adds the "js" class before React hydrates.
    <html lang="en" className={`${marcellus.variable} ${mulish.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        {/* Reveal animations only hide content once this class is set, so the page reads fine without scripts. */}
        <Script id="js-class" strategy="beforeInteractive">{"document.documentElement.classList.add('js')"}</Script>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <SmoothScroll />
      </body>
    </html>
  );
}

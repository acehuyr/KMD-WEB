import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/nav-links";
import { SITE_CONTACT, SITE_CONTACT_MAPS_HREF } from "@/content/contact";
import { COMPANY_FOOTER_NOTE } from "@/content/company";
import { Logo } from "./Logo";

/**
 * No social icons on purpose: kmdinterior.com links to no social profile,
 * so there is nothing to link to yet. The icon components stay in
 * components/icons/social.tsx for when profile URLs are confirmed.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer band-dark">
      <div className="wrapper">
        <div className="footer-grid">
          <div className="flex flex-col gap-6">
            <Logo tone="light" />
            <p className="note max-w-sm">{COMPANY_FOOTER_NOTE}</p>
          </div>
          <nav aria-labelledby="footer-pages">
            <h2 id="footer-pages">Pages</h2>
            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <address className="flex flex-col gap-2 not-italic">
              <a href={SITE_CONTACT_MAPS_HREF} target="_blank" rel="noreferrer">
                {SITE_CONTACT.addressLines.map((line) => <span key={line} className="block">{line}</span>)}
              </a>
              <a href={`tel:${SITE_CONTACT.phoneTel}`} className="pt-2">{SITE_CONTACT.phoneDisplay}</a>
              <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
            </address>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {year} KMD Interiors Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <Link href="/privacy">Privacy policy</Link>
            <a href="#main-content">Back to the top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

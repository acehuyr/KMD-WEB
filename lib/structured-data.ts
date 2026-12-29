import { COMPANY_FOOTER_NOTE } from "@/content/company";
import { SITE_CONTACT, SITE_CONTACT_MAPS_HREF } from "@/content/contact";
import type { ServicePage } from "@/content/service-pages";
import type { Service } from "@/content/services";
import { TEAM } from "@/content/team";
import { SITE_URL } from "@/lib/page-metadata";

/**
 * schema.org labels that tell search engines and AI assistants who KMD is
 * and what each page is about.
 *
 * Rule: label only what a visitor can read on the page. Left out until
 * KMD confirms them: PIN code, opening hours, founding year and official
 * social profiles (`sameAs`). Left out for good: ratings and reviews,
 * which Google does not accept from a business about itself. The questions
 * on the service pages carry no FAQPage label, because Google stopped
 * using it in May 2026.
 */

const COMPANY_NAME = "KMD Interiors Pvt. Ltd.";
const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const BUSINESS = { "@id": BUSINESS_ID };

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** Every page: the firm itself, matching the footer, and the website it owns. */
export function businessGraph() {
  return graph(
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": BUSINESS_ID,
      name: COMPANY_NAME,
      description: COMPANY_FOOTER_NOTE,
      url: SITE_URL,
      logo: `${SITE_URL}/brand/kmd-logo-bronze.png`,
      image: `${SITE_URL}/projects/lounge-brass-chandelier.webp`,
      telephone: SITE_CONTACT.phoneTel,
      email: SITE_CONTACT.email,
      address: { "@type": "PostalAddress", ...SITE_CONTACT.postalAddress },
      hasMap: SITE_CONTACT_MAPS_HREF,
    },
    { "@type": "WebSite", "@id": WEBSITE_ID, name: COMPANY_NAME, url: SITE_URL, inLanguage: "en-IN", publisher: BUSINESS },
  );
}

/** About page: the people named there, and where they work. */
export function teamGraph() {
  return graph(...TEAM.map(({ name, role }) => ({ "@type": "Person", name, jobTitle: role, worksFor: BUSINESS })));
}

/** One service page: what is offered and by whom, and the page's place in the site. */
export function serviceGraph(service: Service, page: ServicePage) {
  const url = `${SITE_URL}/services/${service.slug}`;
  return graph(
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.name,
      description: page.intro,
      url,
      provider: BUSINESS,
      areaServed: { "@type": "Country", name: "India" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: page.scopeHeading,
        itemListElement: page.scope.map(({ name, text }) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name, description: text },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: service.name, item: url },
      ],
    },
  );
}

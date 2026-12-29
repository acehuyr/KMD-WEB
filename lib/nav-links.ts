import { SERVICES } from "@/content/services";

export type NavLink = {
  label: string;
  href: string;
};

/**
 * Primary site navigation.
 *
 * Services and Process are homepage sections, so they link to anchors on
 * `/`. Each service also has its own page, linked from that section and
 * from the footer. The bare
 * `/services` and `/process` addresses redirect there (next.config.ts).
 *
 * Clients has been dropped from the nav entirely: that section only
 * renders once a verified client list exists (see content/clients.ts),
 * so linking to it now would scroll to nothing.
 */
export const NAV_LINKS: NavLink[] = [
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
];

/** Shorter link set for the footer. */
export const FOOTER_LINKS: NavLink[] = [
  { label: "Projects", href: "/projects" },
  ...SERVICES.map((service) => ({ label: service.name, href: `/services/${service.slug}` })),
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

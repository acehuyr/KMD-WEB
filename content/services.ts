export type Service = {
  title: string;
  description: string;
  capabilities: string[];
};

/**
 * KMD's three services. Carpentry and turnkey contracting follow the 2026
 * company profile (page 4); interior design follows the live site's
 * Services page. Capabilities come from the profile's "Our area of
 * expertise" list and the live site's "Our Expertise" page.
 */
export const SERVICES: Service[] = [
  {
    title: "Artistry in carpentry",
    description:
      "Carpentry is the craft the firm was built on. Our trained artisans combine traditional hand skills with modern machinery to meet tight timelines, difficult site conditions and demanding designs.",
    capabilities: ["Carpentry work", "Custom furniture", "Modular kitchens", "Storage and cabinets", "Loose furniture"],
  },
  {
    title: "Turnkey contracting",
    description:
      "We take responsibility for every part of a project, from design to complete execution, and our own teams carry out the civil and interior works.",
    capabilities: ["Civil work", "False ceilings of all types", "POP and painting", "Metal fabrication", "Carpets"],
  },
  {
    title: "Interior design",
    description:
      "We plan each space around how it will be used, and work with you and your designer from the first drawings to the final choice of materials.",
    capabilities: ["Design", "Space planning", "Material selection", "3D visualisation"],
  },
];

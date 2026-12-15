export type ProcessStage = {
  title: string;
  description: string;
};

/**
 * The six stages from KMD's 2026 company profile ("From brief to
 * handover", page 8), written out as full sentences. They replace the
 * older four-stage process from the live site.
 */
export const PROCESS: ProcessStage[] = [
  {
    title: "Consult and brief",
    description: "We learn about your lifestyle or brand, your budget and your timeline, and we study the site in detail.",
  },
  {
    title: "Design and drawings",
    description: "We prepare concepts, soft drawings and working drawings together with you and your designer.",
  },
  {
    title: "Materials and finishes",
    description: "You approve samples of the veneers, stone, metal, fabric and hardware before anything is made.",
  },
  {
    title: "Factory manufacturing",
    description: "Furniture, wardrobes and partitions are made in our 14,000 sq ft factory in Kandivali West, Mumbai.",
  },
  {
    title: "Site execution",
    description: "Our project managers run the civil, MEP, false ceiling, carpentry and finishing work on site.",
  },
  {
    title: "Quality check and handover",
    description: "We check the work at several stages, close every snag and hand the space over on time.",
  },
];

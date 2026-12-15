export type TeamMember = {
  name: string;
  role: string;
};

/**
 * Leadership as listed in KMD's 2026 company profile (pages 3 and 80).
 * Only the three roles the profile states unambiguously are listed; the
 * rest of its organisation chart did not extract cleanly enough to
 * attribute names to roles. [CONFIRM: add the leads once checked.]
 */
export const TEAM: TeamMember[] = [
  { name: "Manish Suthar", role: "Managing Director and CEO" },
  { name: "Dilip Suthar", role: "Design Head" },
  { name: "Kishan Suthar", role: "Projects Head" },
];

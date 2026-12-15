export type Sector = {
  title: string;
  description: string;
};

/**
 * The six sectors from KMD's 2026 company profile ("Sectors we serve",
 * page 7). They replace the live site's older four categories.
 */
export const SECTORS: Sector[] = [
  { title: "Premium residences", description: "We fit out apartments, penthouses and villas." },
  { title: "Corporate offices", description: "We deliver high-end office fit-outs." },
  { title: "Hospitality", description: "We build interiors for hotels, restaurants and bars." },
  { title: "Clubhouses", description: "We build residential amenities for developers." },
  { title: "Sales lounges and show flats", description: "We build experience centres that help developers sell homes." },
  { title: "Wardrobes and joinery", description: "We make wardrobes and joinery in our own factory." },
];

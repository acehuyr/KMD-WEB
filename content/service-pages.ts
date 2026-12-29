/**
 * The text of each service's own page, by the service's slug.
 *
 * Every fact comes from what the site already says (company.ts, process.ts,
 * services.ts, team.ts, the page text) or from the photographs in
 * projects.ts. No prices, durations, guarantees, clients or project names:
 * KMD has not published any. [CONFIRM with KMD before adding one.]
 *
 * Each answer opens with the answer itself and names KMD, so that it still
 * makes sense when a search engine or an AI assistant quotes it alone.
 */
export type ServicePage = {
  /** Page title and heading. */
  title: string;
  heading: string;
  /** What KMD does, in two or three plain sentences. Also the meta description. */
  intro: string;
  leadPhotoId: string;
  sidePhotoId: string;
  scopeHeading: string;
  scope: { name: string; text: string }[];
  questionsHeading: string;
  questions: { question: string; answer: string }[];
};

const SERVICE_PAGES: Record<string, ServicePage> = {
  carpentry: {
    title: "Custom carpentry and joinery in Mumbai",
    heading: "Custom carpentry and joinery, made in our own Mumbai factory.",
    intro:
      "KMD Interiors makes wardrobes, partitions and custom furniture in its 14,000 sq ft factory in Kandivali West, Mumbai. The same company fits them on site.",
    leadPhotoId: "living-room-marble-credenza",
    sidePhotoId: "concealed-drawers-leather",
    scopeHeading: "What we make",
    scope: [
      { name: "Wardrobes and dressing rooms", text: "Full-height shutters in veneer, glass or high gloss, with drawers, lit shelves and shoe racks inside." },
      { name: "Modular kitchens", text: "Cabinets in finishes such as burl veneer and two-tone lacquer." },
      { name: "Storage and cabinets", text: "Fitted cabinetry for living rooms, corridors and studies." },
      { name: "Custom furniture", text: "One-off pieces and special finishes, built from a designer’s drawing or from ours." },
      { name: "Loose furniture", text: "Free-standing pieces, such as beds and benches." },
    ],
    questionsHeading: "Questions about carpentry",
    questions: [
      {
        question: "Where is the furniture made?",
        answer:
          "KMD makes it in its own factory in Kandivali West, Mumbai. The factory covers 14,000 sq ft, and our own craftsmen make the wardrobes, partitions and furniture there.",
      },
      {
        question: "Can you build from my architect’s drawings?",
        answer:
          "Yes. KMD builds from drawings by your architect or designer, or from its own designs. Email us the drawings and mention them in your enquiry.",
      },
      {
        question: "Can I see the materials before you start?",
        answer:
          "Yes. You approve samples of the veneers, stone, metal, fabric and hardware before KMD makes anything.",
      },
      {
        question: "Which finishes have you worked with?",
        answer:
          "KMD’s finished rooms include oak, French oak bark, burl and ebony veneers, high-gloss and lacquer shutters, bronze-framed glass and drawers with leather bases. You can see each of them in our project photographs.",
      },
    ],
  },
  "turnkey-contracting": {
    title: "Turnkey interior contractor in Mumbai",
    heading: "Turnkey interior contracting, from the first drawings to handover.",
    intro:
      "KMD Interiors is a turnkey interior contractor in Mumbai. We take responsibility for every part of a project, from design to handover, and our own teams carry out the civil and interior works.",
    leadPhotoId: "entrance-brass-screen",
    sidePhotoId: "formal-lounge-timber-cladding",
    scopeHeading: "What a turnkey project covers",
    scope: [
      { name: "Civil work and services", text: "The building work a room needs before it is fitted out, with the mechanical, electrical and plumbing work." },
      { name: "False ceilings", text: "Ceilings of all types, including cove-lit and timber-clad ones." },
      { name: "Carpentry and furniture", text: "Made in our own factory and fitted by the same company." },
      { name: "Metal fabrication", text: "Screens, frames and doors, such as the brass jaali doors above." },
      { name: "POP, painting and carpets", text: "Plaster of Paris work, paint and carpets, to finish the rooms." },
    ],
    questionsHeading: "Questions about turnkey projects",
    questions: [
      {
        question: "What does a turnkey interior contractor do?",
        answer:
          "A turnkey contractor takes a project from design to handover, so you deal with one company instead of several. At KMD that covers the drawings, civil work, false ceilings, carpentry, metalwork, painting and finishing.",
      },
      {
        question: "Who runs the work on site?",
        answer:
          "KMD’s own project managers run it. They look after the civil, electrical, plumbing, false ceiling, carpentry and finishing work, check it at several stages and close every snag before handover.",
      },
      {
        question: "What kinds of project do you take on?",
        answer:
          "KMD fits out premium residences, corporate offices, hotels, restaurants and bars, clubhouses, sales lounges and show flats. The firm has delivered more than 100 projects in over 11 years.",
      },
      {
        question: "Do you work outside Mumbai?",
        answer:
          "Yes. KMD takes on projects across India and abroad. The office, the factory and the experience centre are all in Mumbai.",
      },
    ],
  },
  "interior-design": {
    title: "Interior design in Mumbai for homes, offices and hotels",
    heading: "Interior design for homes, offices and hotels, by the firm that builds it.",
    intro:
      "KMD Interiors, based in Santacruz West, Mumbai, plans each space around how it will be used. We prepare the concepts, working drawings and 3D views, and our own factory and site teams build from them.",
    leadPhotoId: "dining-room-crane-artwork",
    sidePhotoId: "powder-room-quartzite",
    scopeHeading: "What the design work includes",
    scope: [
      { name: "Space planning", text: "A layout that starts from how you will use each room and a detailed study of the site." },
      { name: "Concepts and drawings", text: "Concepts, soft drawings and working drawings, prepared together with you and your designer." },
      { name: "3D visualisation", text: "Views that show you the room before it is built." },
      { name: "Material selection", text: "Samples of veneer, stone, metal, fabric and hardware for you to approve." },
    ],
    questionsHeading: "Questions about design",
    questions: [
      {
        question: "How does a design project start?",
        answer:
          "It starts with a brief. KMD learns about your lifestyle or brand, your budget and your timeline, and studies the site in detail before drawing anything.",
      },
      {
        question: "What should I send with a first enquiry?",
        answer:
          "KMD needs only your name, phone number, email and a short message. The location, type of project, approximate area, budget and start date help us give you a better first answer.",
      },
      {
        question: "Do you design modern or traditional interiors?",
        answer:
          "KMD does both. Our project photographs show the range, from an all-white contemporary bedroom to a dining room with a carved solid-wood table.",
      },
      {
        question: "Who leads the design team?",
        answer:
          "Dilip Suthar is KMD’s Design Head. Kishan Suthar heads projects, and Manish Suthar is Managing Director and CEO.",
      },
    ],
  },
};

export function getServicePage(slug: string): ServicePage {
  const page = SERVICE_PAGES[slug];
  if (!page) throw new Error(`No page text for service: "${slug}"`);
  return page;
}

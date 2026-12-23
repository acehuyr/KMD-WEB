/**
 * The portfolio's chapters, in the order the company profile presents
 * them (KMD Interior — Profile, 2026). The gallery renders one group per
 * category, in this order.
 */
export const GALLERY_CATEGORIES = [
  "Living & dining",
  "Bedrooms",
  "Wardrobes & dressing",
  "Kitchens & bathrooms",
  "Lounges, leisure & details",
  "Hotels & clubhouses",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

/** URL fragment for a category on the projects page, e.g. "living-dining". */
export const categorySlug = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

export type GalleryPhoto = {
  id: string;
  src: string;
  /** Describes the space, for screen readers — not a filename. */
  alt: string;
  /** Short visible caption. Describes what is shown, nothing more. */
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
};

/**
 * KMD Interiors Pvt. Ltd.'s completed work, as photographed.
 *
 * This is a photo gallery rather than a list of named projects, and that
 * is deliberate: no client, location, size or year is published for any
 * of these spaces, and inventing them would be fabrication.
 *
 * Sources, all stored locally in public/projects as WebP (no upscale):
 * - 13 frames were downloaded from kmdinterior.com. Three more from that
 *   apartment (two teak-floored living-room views and the blue-headboard
 *   bedroom) were dropped as the weakest images.
 * - The rest come from KMD's own company profile (PDF, 2026), checked
 *   photo by photo; the remaining unused ones show people, repeat a room
 *   already here, are renders or too small, or credit a named developer. Captions
 *   use the profile's own titles where it gives one ("Grand Formal
 *   Living", "The Shoe Gallery"…). Two frames
 *   with a person in them were cropped to remove them. Images in the profile that are 3D renders
 *   rather than photographs of finished work were left out. The PPTX
 *   version of the profile holds the same pictures, re-cropped and
 *   enlarged with no added detail, so the PDF originals were used.
 * - The gallery shows each category as rows of three equal 4:3 frames
 *   (see components/projects/PhotoGallery.tsx). Photographs that share a
 *   row share a tone (brightness and warmth), so a row never mixes a dark
 *   amber room with a bright white one. Keep that rule when reordering or
 *   adding photographs.
 * - "Hotels & clubhouses" frames come from the profile's hospitality
 *   chapter, which it describes as projects of KMD's group. Captions
 *   describe the space only: no hotel, club, developer or brand is named
 *   until that attribution is confirmed.
 *
 * Grouped by category, in GALLERY_CATEGORIES order: the gallery and its
 * viewer both walk this array from top to bottom.
 */
export const GALLERY: GalleryPhoto[] = [
  // — Living & dining —
  {
    id: "grand-formal-living",
    src: "/projects/grand-formal-living.webp",
    alt: "Grand formal living room with deep leather sofas, a sculpted timber coffee table and a hand-knotted red rug over walnut flooring, lit by cove lighting and sheer drapes",
    caption: "Grand formal living",
    category: "Living & dining",
    width: 1160,
    height: 1092,
  },
  {
    id: "living-room-city-view",
    src: "/projects/living-room-city-view.webp",
    alt: "Living room at dusk with tan leather seating, a backlit stone television wall and the city skyline through a full-height window",
    caption: "Living room with backlit stone wall",
    category: "Living & dining",
    width: 1070,
    height: 671,
  },
  {
    id: "warm-luxe-living-dining",
    src: "/projects/warm-luxe-living-dining.webp",
    alt: "Living and dining room with a book-matched stone television wall with an LED reveal, a herringbone veneer accent and a crystal chandelier under a mirror-finish ceiling",
    caption: "Warm luxe living and dining",
    category: "Living & dining",
    width: 659,
    height: 621,
  },
  {
    id: "formal-lounge-timber-cladding",
    src: "/projects/formal-lounge-timber-cladding.webp",
    alt: "Long formal lounge with polished Italian marble flooring, vertical timber wall cladding and several seating groups under perimeter cove lighting",
    caption: "Expansive formal lounge",
    category: "Living & dining",
    width: 785,
    height: 960,
  },
  {
    id: "living-room-marble-credenza",
    src: "/projects/living-room-marble-credenza.webp",
    alt: "Marble-topped credenza with high-gloss walnut fronts running the length of a living room, set behind a curved bouclé sofa",
    caption: "Marble and walnut credenza",
    category: "Living & dining",
    width: 2048,
    height: 1536,
  },
  {
    id: "sculptural-lounge",
    src: "/projects/sculptural-lounge.webp",
    alt: "Lounge with an ebony-veneer wall set with fine metal inlays, backlit floating shelves and a curved designer sofa on a pale marble floor",
    caption: "Sculptural lounge",
    category: "Living & dining",
    width: 1020,
    height: 961,
  },
  {
    id: "living-room-evening",
    src: "/projects/living-room-evening.webp",
    alt: "Living room in the evening with the drapes drawn, facing pale bouclé sofas, burgundy armchairs and stepped marble coffee tables under a brass ring chandelier",
    caption: "Living room at evening, drapes drawn",
    category: "Living & dining",
    width: 2048,
    height: 1536,
  },
  {
    id: "lounge-brass-chandelier",
    src: "/projects/lounge-brass-chandelier.webp",
    alt: "Lounge with a pale linen sectional, burgundy tub chairs and a brass ring chandelier, against textured stone walls and a polished marble floor",
    caption: "Lounge with brass ring chandelier",
    category: "Living & dining",
    width: 2048,
    height: 1536,
  },
  {
    id: "dining-room-crane-artwork",
    src: "/projects/dining-room-crane-artwork.webp",
    alt: "Dining room with a marble table and cane-backed chairs, full-height windows onto the city, and a backlit panel depicting cranes among blossom",
    caption: "Dining room with backlit crane panel",
    category: "Living & dining",
    width: 1280,
    height: 960,
  },
  {
    id: "classic-formal-dining",
    src: "/projects/classic-formal-dining.webp",
    alt: "Traditional dining room with a carved solid-wood table, a crystal chandelier and glass-fronted display cabinets, on a marble floor with a contrasting border inlay",
    caption: "Classic formal dining",
    category: "Living & dining",
    width: 907,
    height: 854,
  },
  {
    id: "family-dining-round-table",
    src: "/projects/family-dining-round-table.webp",
    alt: "Ten-seater round marble dining table with tub chairs beside a timber-clad raised platform, under a layered cove-lit ceiling",
    caption: "Family dining",
    category: "Living & dining",
    width: 1020,
    height: 961,
  },
  {
    id: "dining-behind-glass",
    src: "/projects/dining-behind-glass.webp",
    alt: "Formal dining room seen through a black steel-framed glass partition, with grey marble flooring, oak panelling and upholstered chairs around a round table",
    caption: "Dining behind glass",
    category: "Living & dining",
    width: 922,
    height: 868,
  },
  {
    id: "living-room-media-wall",
    src: "/projects/living-room-media-wall.webp",
    alt: "Living room with sculpted 3D wall cladding framing a bespoke media unit with walnut niches and a mustard lacquer accent, facing a long channel-tufted sofa",
    caption: "Media wall living",
    category: "Living & dining",
    width: 1019,
    height: 960,
  },
  {
    id: "living-room-timber-ceiling",
    src: "/projects/living-room-timber-ceiling.webp",
    alt: "Open-plan living room with a timber-clad ceiling, green armchairs, pale sectional seating and a polished marble floor opening onto a balcony",
    caption: "Open-plan living room, timber-clad ceiling",
    category: "Living & dining",
    width: 1072,
    height: 671,
  },

  // — Bedrooms —
  {
    id: "bedroom-patterned-wardrobe",
    src: "/projects/bedroom-patterned-wardrobe.webp",
    alt: "Bedroom beneath a dark timber ceiling, with a wall of full-height wardrobe shutters in a patterned finish, warm bedside lamps and a floral rug",
    caption: "Bedroom with patterned wardrobe shutters",
    category: "Bedrooms",
    width: 1079,
    height: 1333,
  },
  {
    id: "bedroom-agate-panels",
    src: "/projects/bedroom-agate-panels.webp",
    alt: "Bedroom with a leather channel-tufted headboard flanked by tall backlit agate panels, framed by high-gloss fitted wardrobes",
    caption: "Bedroom with backlit agate panels",
    category: "Bedrooms",
    width: 1067,
    height: 665,
  },
  {
    id: "bedroom-serene-neutrals",
    src: "/projects/bedroom-serene-neutrals.webp",
    alt: "Master bedroom with a full-width upholstered headboard wall, wood-textured wall panels and floating bedside units over book-matched marble",
    caption: "Master bedroom in serene neutrals",
    category: "Bedrooms",
    width: 922,
    height: 868,
  },
  {
    id: "bedroom-contemporary-white",
    src: "/projects/bedroom-contemporary-white.webp",
    alt: "All-white contemporary bedroom: a curved cove-lit headboard wall wrapping into a sculpted bedside shelf, full-height fitted wardrobes, a pale plank floor and a full-height window",
    caption: "Bedroom with curved cove lighting",
    category: "Bedrooms",
    width: 1280,
    height: 960,
  },
  {
    id: "guest-bedroom-geometric",
    src: "/projects/guest-bedroom-geometric.webp",
    alt: "Guest bedroom with a geometric panelled headboard wall, a black metal display rack and a copper pendant lamp",
    caption: "Modern guest bedroom",
    category: "Bedrooms",
    width: 1019,
    height: 960,
  },
  {
    id: "bedroom-crafted-furniture",
    src: "/projects/bedroom-crafted-furniture.webp",
    alt: "Bedroom with a leather bed, reading lamps and a walnut bench with a rolled leather seat",
    caption: "Bedroom with crafted furniture",
    category: "Bedrooms",
    width: 1160,
    height: 1092,
  },

  // — Wardrobes & dressing —
  {
    id: "shoe-gallery",
    src: "/projects/shoe-gallery.webp",
    alt: "Glass-fronted shoe wardrobes with gold trims and lit shelves around a central marble island",
    caption: "The shoe gallery",
    category: "Wardrobes & dressing",
    width: 1020,
    height: 961,
  },
  {
    id: "curved-dressing-island",
    src: "/projects/curved-dressing-island.webp",
    alt: "Curved high-gloss wardrobes wrapping a dressing room around a stone-topped island on an LED-lit plinth, over bold marble flooring",
    caption: "Curved dressing island",
    category: "Wardrobes & dressing",
    width: 805,
    height: 961,
  },
  {
    id: "oak-glass-wardrobe",
    src: "/projects/oak-glass-wardrobe.webp",
    alt: "Oak-veneer wardrobe with bronze-profile glass shutters, glass-front drawers and a lit central display niche",
    caption: "Oak and glass wardrobe",
    category: "Wardrobes & dressing",
    width: 837,
    height: 788,
  },
  {
    id: "oak-veneer-flush-shutters",
    src: "/projects/oak-veneer-flush-shutters.webp",
    alt: "Passage lined with flush wardrobe shutters in raw French oak bark veneer, which reads as a plain panelled wall when closed",
    caption: "Panelled flush shutters, French oak veneer",
    category: "Wardrobes & dressing",
    width: 1273,
    height: 2000,
  },
  {
    id: "marble-dressing-room",
    src: "/projects/marble-dressing-room.webp",
    alt: "Dressing room lined in white veined marble, with brass-framed mirrored doors and lit glass shelves for perfume",
    caption: "Dressing room in white marble",
    category: "Wardrobes & dressing",
    width: 638,
    height: 1040,
  },
  {
    id: "concealed-drawers-leather",
    src: "/projects/concealed-drawers-leather.webp",
    alt: "Stack of handle-free timber drawers inside a wardrobe, the lowest pulled out to show its pale leather base and glass side",
    caption: "Concealed drawers with leather bases",
    category: "Wardrobes & dressing",
    width: 960,
    height: 1111,
  },
  {
    id: "walk-in-closet-gold",
    src: "/projects/walk-in-closet-gold.webp",
    alt: "Long walk-in closet lined with gold-framed glass wardrobes, lit by linear LED lines in the ceiling",
    caption: "Luxury walk-in closet",
    category: "Wardrobes & dressing",
    width: 768,
    height: 723,
  },
  {
    id: "shoe-wardrobe-swivel-racks",
    src: "/projects/shoe-wardrobe-swivel-racks.webp",
    alt: "Full-height shoe wardrobe opened to show lit oak shelves and black swivel racks on both sides of a central door",
    caption: "Shoe wardrobe with swivel racks",
    category: "Wardrobes & dressing",
    width: 971,
    height: 1116,
  },
  {
    id: "dressing-room-black-marble",
    src: "/projects/dressing-room-black-marble.webp",
    alt: "Dressing room clad in dramatic black-veined marble, with glowing recessed LED channels and lit glass display cases",
    caption: "Dressing room in black marble",
    category: "Wardrobes & dressing",
    width: 1020,
    height: 961,
  },
  {
    id: "corridor-fitted-joinery",
    src: "/projects/corridor-fitted-joinery.webp",
    alt: "Corridor lined with full-height cream fitted cabinetry beneath a walnut ceiling, lit by a continuous recessed strip above a marble floor",
    caption: "Corridor with full-height fitted joinery",
    category: "Wardrobes & dressing",
    width: 1536,
    height: 2048,
  },

  // — Kitchens & bathrooms —
  {
    id: "kitchen-burl-veneer",
    src: "/projects/kitchen-burl-veneer.webp",
    alt: "Kitchen in rich burl-veneer cabinetry with lit open shelving, a stone breakfast counter and bar stools",
    caption: "Kitchen detailing in burl veneer",
    category: "Kitchens & bathrooms",
    width: 960,
    height: 1111,
  },
  {
    id: "powder-room-quartzite",
    src: "/projects/powder-room-quartzite.webp",
    alt: "Powder room lined in figured quartzite beneath a curved walnut ceiling, with a sculpted stone basin, brass wall-mounted tap and two agate-framed mirrors",
    caption: "Powder room in figured quartzite and walnut",
    category: "Kitchens & bathrooms",
    width: 1536,
    height: 2048,
  },
  {
    id: "double-vanity-stone",
    src: "/projects/double-vanity-stone.webp",
    alt: "Two black stone vessel basins on a veined counter in front of a backlit stone wall, with LED-lit drawers below",
    caption: "Double vanity in stone",
    category: "Kitchens & bathrooms",
    width: 602,
    height: 567,
  },
  {
    id: "bathroom-sculpted-white",
    src: "/projects/bathroom-sculpted-white.webp",
    alt: "White bathroom with a freestanding oval tub on a raised plinth, set against sculpted curved wall panels and layered ceiling coves with concealed lighting",
    caption: "Bathroom with sculpted wall panels",
    category: "Kitchens & bathrooms",
    width: 1280,
    height: 960,
  },
  {
    id: "shower-steel-frame",
    src: "/projects/shower-steel-frame.webp",
    alt: "Black steel-grid glass shower enclosure set against full-height grey marble",
    caption: "Steel-framed shower",
    category: "Kitchens & bathrooms",
    width: 742,
    height: 699,
  },
  {
    id: "kitchen-powder-blue",
    src: "/projects/kitchen-powder-blue.webp",
    alt: "Two-tone kitchen in powder-blue and white lacquer with a quartz countertop, handle-less shutters and an arched fluted-glass door into the pantry",
    caption: "Modern modular kitchen",
    category: "Kitchens & bathrooms",
    width: 1066,
    height: 1104,
  },

  // — Lounges, leisure & details —
  {
    id: "entrance-brass-screen",
    src: "/projects/entrance-brass-screen.webp",
    alt: "Laser-cut brass-finish sliding doors with a floral jaali pattern, set into book-matched white marble and opening onto the home mandir",
    caption: "Brass jaali mandir doors",
    category: "Lounges, leisure & details",
    width: 2048,
    height: 1536,
  },
  {
    id: "study-reading-lounge",
    src: "/projects/study-reading-lounge.webp",
    alt: "Study with a curved cove ceiling sweeping over a glass-top desk, lit shelving and a framed display wall",
    caption: "Study and reading lounge",
    category: "Lounges, leisure & details",
    width: 922,
    height: 868,
  },
  {
    id: "home-theatre",
    src: "/projects/home-theatre.webp",
    alt: "Private home theatre with tiered rows of velvet recliners behind a tufted tan leather lounger, on warm timber flooring",
    caption: "Private home theatre",
    category: "Lounges, leisure & details",
    width: 1156,
    height: 650,
  },
  {
    id: "residence-passages",
    src: "/projects/residence-passages.webp",
    alt: "Three residence passages side by side: a mirrored corridor lit by backlit onyx panels, a hallway lined in fluted timber, and a fluted timber screen framing an etched glass artwork",
    caption: "Entrance passages in fluted timber, onyx and etched glass",
    category: "Lounges, leisure & details",
    width: 1072,
    height: 566,
  },
  {
    id: "reception-metal-screen",
    src: "/projects/reception-metal-screen.webp",
    alt: "Reception lounge defined by a black metal grid screen on a white marble base, with two lounge chairs",
    caption: "Reception lounge with metal screen",
    category: "Lounges, leisure & details",
    width: 713,
    height: 672,
  },
  {
    id: "games-room",
    src: "/projects/games-room.webp",
    alt: "Billiards room with a bold black-and-white striped marble floor, a timber-clad ceiling and full-height veneered storage",
    caption: "Games room",
    category: "Lounges, leisure & details",
    width: 1156,
    height: 650,
  },
  {
    id: "display-niches",
    src: "/projects/display-niches.webp",
    alt: "Deep black-framed display niches outlined in LED light, each holding a designer chair like a gallery piece",
    caption: "Illuminated display niches",
    category: "Lounges, leisure & details",
    width: 921,
    height: 867,
  },

  // — Hotels & clubhouses (group projects — see note above) —
  {
    id: "arched-arrival-gallery",
    src: "/projects/arched-arrival-gallery.webp",
    alt: "Arrival gallery framed by a long sequence of black metal arches over a marble floor inlaid with a chevron pattern",
    caption: "Arched arrival gallery",
    category: "Hotels & clubhouses",
    width: 640,
    height: 1156,
  },
  {
    id: "clubhouse-lounge",
    src: "/projects/clubhouse-lounge.webp",
    alt: "Clubhouse lounge with grey panelled walls, an abstract artwork, a pale sofa and nesting round tables on a patterned carpet",
    caption: "Clubhouse lounge",
    category: "Hotels & clubhouses",
    width: 465,
    height: 867,
  },
  {
    id: "clubhouse-guest-room",
    src: "/projects/clubhouse-guest-room.webp",
    alt: "Guest room with crisp white bedding, a fluted dark headboard wall hung with a large abstract artwork, and panelled grey walls",
    caption: "Clubhouse guest room",
    category: "Hotels & clubhouses",
    width: 515,
    height: 960,
  },
];

/**
 * Look a photograph up by id.
 *
 * Every placement outside the gallery goes through this rather than
 * `GALLERY[n]`. Positional access is what let three photographs end up
 * in five different sections — the hero, "Who We Are", Selected Work,
 * Design Philosophy and the closing CTA all pointed at the same handful
 * of indexes, and nothing in the code made that visible. Named lookups
 * make each placement legible, survive reordering the array, and throw
 * at build time on a typo instead of rendering the wrong room.
 */
export function getPhoto(id: string): GalleryPhoto {
  const photo = GALLERY.find((candidate) => candidate.id === id);
  if (!photo) throw new Error(`Unknown photo id: "${id}"`);
  return photo;
}

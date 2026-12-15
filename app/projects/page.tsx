import type { Metadata } from "next";
import { FinalCta } from "@/components/home/FinalCta";
import { PhotoGallery } from "@/components/projects/PhotoGallery";
import { SplitWords } from "@/components/motion/SplitWords";

const DESCRIPTION =
  "Completed interiors by KMD Interiors Pvt. Ltd.: living and dining rooms, bedrooms, wardrobes and dressing rooms, kitchens, bathrooms and home theatres.";

export const metadata: Metadata = {
  title: "Projects",
  description: DESCRIPTION,
  openGraph: {
    title: "Projects | KMD Interiors Pvt. Ltd.",
    description: DESCRIPTION,
    images: [{ url: "/projects/entrance-brass-screen.webp", width: 2048, height: 1536, alt: "Laser-cut brass-finish sliding doors with a floral jaali pattern, set into book-matched white marble" }],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <section aria-labelledby="projects-heading" className="wrapper page-head">
        <h1 id="projects-heading" className="display max-w-5xl" data-reveal="words-load"><SplitWords text="These photographs show interiors we have designed, built and finished." /></h1>
        <p className="lede" data-reveal="fade">Our own team carried out the carpentry, joinery, false ceilings, stonework and finishing in every room shown here.</p>
      </section>
      <section className="wrapper pb-[var(--space-section)]" aria-label="Photographs of completed interiors">
        <PhotoGallery />
      </section>
      <FinalCta />
    </>
  );
}

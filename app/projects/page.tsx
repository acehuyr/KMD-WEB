import { FinalCta } from "@/components/home/FinalCta";
import { PhotoGallery } from "@/components/projects/PhotoGallery";
import { SplitWords } from "@/components/motion/SplitWords";
import { pageMetadata } from "@/lib/page-metadata";

const DESCRIPTION =
  "Completed interiors by KMD Interiors Pvt. Ltd.: living and dining rooms, bedrooms, wardrobes and dressing rooms, kitchens, bathrooms and home theatres.";

export const metadata = pageMetadata({
  title: "Projects",
  description: DESCRIPTION,
  path: "/projects",
  photoId: "entrance-brass-screen",
});

export default function ProjectsPage() {
  return (
    <>
      <section aria-labelledby="projects-heading" className="wrapper page-head">
        <h1 id="projects-heading" className="display max-w-5xl" data-reveal="words-load"><SplitWords text="Homes, hotels and clubhouses we have fitted out" /></h1>
        <p className="lede" data-reveal="fade">Our own team carried out the carpentry, joinery, false ceilings, stonework and finishing in every room here.</p>
      </section>
      <section className="wrapper pb-[var(--space-section)]" aria-label="Photographs of completed interiors">
        <PhotoGallery />
      </section>
      <FinalCta />
    </>
  );
}

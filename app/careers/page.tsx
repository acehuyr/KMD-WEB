import { Photo } from "@/components/ui/Photo";
import { OpenPositions } from "@/components/careers/OpenPositions";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { getPhoto } from "@/content/projects";
import { SplitWords } from "@/components/motion/SplitWords";
import { pageMetadata } from "@/lib/page-metadata";

// The application form's server action runs under this page's time
// limit. Emailing a CV through Gmail takes a few seconds, more if a mail
// server address has to be retried (lib/enquiry-delivery.ts).
export const maxDuration = 60;

export const metadata = pageMetadata({
  title: "Careers",
  description: "Work with KMD Interiors Pvt. Ltd.: designers, project managers and craftsmen delivering interior design, turnkey contracting and carpentry in Mumbai.",
  path: "/careers",
  photoId: "shoe-wardrobe-swivel-racks",
});

// Joinery made in KMD's own factory, the closest thing on file to a
// picture of the work itself: no photograph of the team or factory exists.
const CAREERS_PHOTO = getPhoto("shoe-wardrobe-swivel-racks");

export default function CareersPage() {
  return (
    <>
      <section aria-labelledby="careers-heading" className="wrapper page-head">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-[8%]">
          <div>
            <h1 id="careers-heading" className="display" data-reveal="words-load"><SplitWords text="Join the designers, project managers and craftsmen who build our interiors." /></h1>
            <p className="lede" data-reveal="fade">We look for people who care about finishing, whether they work at a drawing board, on site or in our factory.</p>
          </div>
          <figure>
            <Photo photo={CAREERS_PHOTO} sizes="(min-width: 1024px) 36vw, calc(100vw - 48px)" natural className="w-full" />
            <figcaption className="note mt-3">{CAREERS_PHOTO.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="apply-heading" className="wrapper section border-t border-rule apply">
        <div className="apply-intro">
          <h2 id="apply-heading" className="heading" data-reveal="words"><SplitWords text="Apply" /></h2>
          <OpenPositions />
        </div>
        <ApplicationForm />
      </section>
    </>
  );
}

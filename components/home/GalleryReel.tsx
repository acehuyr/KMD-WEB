import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { GALLERY, getPhoto } from "@/content/projects";

// The daylight family: white marble, pale timber and soft grey, all of a
// similar brightness, so the row reads as one set. None of these appear
// elsewhere on the homepage.
const REEL = [
  "bedroom-serene-neutrals",
  "entrance-brass-screen",
  "bathroom-sculpted-white",
  "kitchen-powder-blue",
  "bedroom-contemporary-white",
  "study-reading-lounge",
  "arched-arrival-gallery",
].map(getPhoto);

/** A plain horizontal row: it scrolls sideways with a swipe or trackpad. */
export function GalleryReel() {
  return (
    <section className="section border-t border-rule" aria-labelledby="reel-heading">
      <div className="wrapper section-head">
        <h2 id="reel-heading" className="heading">These rooms show how we work with daylight, white marble and pale timber.</h2>
        <p className="body-copy">Scroll sideways through the row to see bedrooms, a bathroom, a kitchen, a study and two entrances.</p>
      </div>
      <div className="reel-viewport">
        <div className="reel-track">
          {REEL.map((photo) => (
            <figure key={photo.id} className="reel-item">
              <Link href={`/projects#${photo.id}`} className="reel-link" aria-label={`${photo.caption}, in the projects gallery`}>
                <Photo photo={photo} natural sizes="(min-width: 1024px) 40vw, 80vw" className="reel-photo" />
              </Link>
              <figcaption className="reel-caption note">{photo.caption}</figcaption>
            </figure>
          ))}
          <div className="reel-end">
            <p className="note">The projects page has all {GALLERY.length} photographs, grouped by type of room.</p>
            <Link href="/projects" className="button-outline">See every photograph</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { getPhoto } from "@/content/projects";
import { SplitWords } from "@/components/motion/SplitWords";

// Three rooms from the warm timber-and-amber family, so they sit together
// on one screen. Descriptions follow the company profile.
const WORK = [
  { id: "grand-formal-living", text: "Deep leather seating and a sculpted timber coffee table sit on a hand-knotted rug over walnut flooring.", sizes: "(min-width: 768px) 55vw, 100vw" },
  { id: "bedroom-patterned-wardrobe", text: "A wall of full-height patterned wardrobe shutters runs beside the bed, under a dark timber ceiling.", sizes: "(min-width: 768px) 33vw, 100vw" },
  { id: "curved-dressing-island", text: "Curved high-gloss wardrobes wrap the room around a stone-topped island on an LED-lit plinth.", sizes: "(min-width: 768px) 70vw, 100vw" },
];

export function FeaturedProjects() {
  return (
    <section className="wrapper section" aria-labelledby="selected-heading">
      <div className="section-head">
        <h2 id="selected-heading" className="heading" data-reveal="words"><SplitWords text="These are some of the rooms we have designed, built and finished." /></h2>
        <p className="body-copy" data-reveal="fade">Each one was made by our own team, from the carpentry and stonework to the lighting and the final polish.</p>
      </div>
      <div className="selected-grid">
        {WORK.map((item, index) => {
          const photo = getPhoto(item.id);
          return (
            <div className={`selected-item-${index + 1}`} key={item.id}>
              <Link href={`/projects#${item.id}`} className="work-link">
                <div className="work-image"><Photo photo={photo} natural sizes={item.sizes} className="w-full" /></div>
                <div className="work-caption">
                  <h3 className="subheading">{photo.caption}</h3>
                  <p className="note">{item.text}</p>
                </div>
              </Link>
            </div>
          );
        })}
        <div className="selected-aside">
          <Link href="/projects" className="button-outline">See all our projects</Link>
        </div>
      </div>
    </section>
  );
}

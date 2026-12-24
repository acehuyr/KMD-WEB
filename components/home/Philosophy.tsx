import { Photo } from "@/components/ui/Photo";
import { getPhoto } from "@/content/projects";
import { FillWords } from "@/components/motion/FillWords";

const PHOTO = getPhoto("dressing-room-black-marble");

/** A message from KMD's managing director, from the 2026 company profile (page 79). */
export function Philosophy() {
  return (
    <section className="band-dark section" aria-labelledby="quote-heading">
      <div className="wrapper quote-grid">
        <div data-reveal="photo"><Photo photo={PHOTO} natural sizes="(min-width: 768px) 45vw, calc(100vw - 48px)" /></div>
        <figure>
          <h2 id="quote-heading" className="sr-only">A message from our managing director</h2>
          <blockquote>
            <p><FillWords text="“Our success has been earned by providing excellent service and by the repeat business our clients give us, built on the continuous trust they place in every project we deliver.”" /></p>
          </blockquote>
          <figcaption className="note">Manish Suthar, Managing Director and CEO</figcaption>
        </figure>
      </div>
    </section>
  );
}

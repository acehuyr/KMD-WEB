import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { getPhoto } from "@/content/projects";
import { SplitWords } from "@/components/motion/SplitWords";

const PHOTO = getPhoto("oak-veneer-flush-shutters");

export function About() {
  return (
    <section id="studio" className="wrapper section border-t border-rule" aria-labelledby="studio-heading">
      <h2 id="studio-heading" className="heading max-w-5xl" data-reveal="words"><SplitWords text="Our craftsmen, supervisors and project managers work from one office, factory and experience centre in Mumbai." /></h2>
      <div className="studio-grid">
        <figure className="studio-photo">
          <Photo photo={PHOTO} natural sizes="(min-width: 768px) 30vw, 340px" />
          <figcaption className="note">{PHOTO.caption}</figcaption>
        </figure>
        <div className="studio-copy body-copy" data-reveal="fade">
          <p>We work on premium residences, high-end office fit-outs and hospitality interiors, along with clubhouses, sales lounges and show flats in cities across India.</p>
          <p>Because we own our factory and know special finishes well, we can build what a designer has drawn, including custom-made furniture.</p>
          <p>In over 11 years we have delivered more than 100 projects for over 50 clients, with more than 200 craftsmen of our own.</p>
          <Link href="/about" className="text-link">Read more about the studio</Link>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { FinalCta } from "@/components/home/FinalCta";
import { Photo } from "@/components/ui/Photo";
import { COMPANY_FACTS, COMPANY_STORY } from "@/content/company";
import { SECTORS } from "@/content/expertise";
import { getPhoto } from "@/content/projects";
import { TEAM } from "@/content/team";
import { SplitWords } from "@/components/motion/SplitWords";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/page-metadata";
import { teamGraph } from "@/lib/structured-data";

const DESCRIPTION =
  "KMD Interiors Pvt. Ltd. is a Mumbai interior contracting firm with its own 14,000 sq ft factory, delivering luxury residences, offices and hospitality interiors for over 11 years.";

export const metadata = pageMetadata({
  title: "About",
  description: DESCRIPTION,
  path: "/about",
  photoId: "corridor-fitted-joinery",
});

const STORY_PHOTO = getPhoto("corridor-fitted-joinery");

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-heading" className="wrapper page-head">
        <h1 id="about-heading" className="display max-w-5xl" data-reveal="words-load"><SplitWords text="For over 11 years, our team has designed, made and fitted luxury interiors across India." /></h1>
        <p className="lede" data-reveal="fade">We work from an office, a factory and an experience centre in Mumbai, with our own craftsmen, supervisors and project managers.</p>
      </section>

      <section className="wrapper story" aria-labelledby="story-heading">
        <figure>
          <div data-reveal="photo"><Photo photo={STORY_PHOTO} eager sizes="(min-width: 768px) 45vw, calc(100vw - 48px)" natural /></div>
          <figcaption className="note mt-3">{STORY_PHOTO.caption}</figcaption>
        </figure>
        <div className="story-copy">
          <h2 id="story-heading" className="heading" data-reveal="words"><SplitWords text="Carpentry came first." /></h2>
          <div className="body-copy">
            {COMPANY_STORY.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <dl className="facts">
            {COMPANY_FACTS.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
          </dl>
        </div>
      </section>

      <section aria-labelledby="sectors-heading" className="band-dark section">
        <div className="wrapper sectors">
          <h2 id="sectors-heading" className="body-copy">What we build</h2>
          <ul>{SECTORS.map((sector) => <li key={sector}>{sector}</li>)}</ul>
        </div>
      </section>

      {/* Portrait and message from the 2026 company profile (page 79), quoted as written. */}
      <section aria-labelledby="team-heading" className="wrapper section people">
        <h2 id="team-heading" className="sr-only">The people who lead KMD</h2>
        <Image src="/brand/manish-suthar.webp" width={960} height={960} alt="Manish Suthar, Managing Director and CEO of KMD Interiors, seated at his desk" sizes="(min-width: 768px) 25vw, 60vw" className="people-portrait" />
        <div>
          <blockquote className="pull-quote" data-reveal="fade">
            <p>“Earning the respect and support of our clients has been a lifelong endeavour. Our team is dedicated to superior workmanship that fulfils every client’s vision. We look forward to being associated with you.”</p>
          </blockquote>
          <ul className="people-list">
            {TEAM.map((member) => <li key={member.name}><span className="subheading">{member.name}</span> <span className="note">{member.role}</span></li>)}
          </ul>
        </div>
      </section>

      <FinalCta />
      <JsonLd data={teamGraph()} />
    </>
  );
}

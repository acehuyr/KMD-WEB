import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/home/FinalCta";
import { Photo } from "@/components/ui/Photo";
import { Statistics } from "@/components/home/Statistics";
import { COMPANY_STORY } from "@/content/company";
import { getPhoto } from "@/content/projects";
import { TEAM } from "@/content/team";
import { SplitWords } from "@/components/motion/SplitWords";

const DESCRIPTION =
  "KMD Interiors Pvt. Ltd. is a Mumbai interior contracting firm with its own 14,000 sq ft factory, delivering luxury residences, offices and hospitality interiors for over 11 years.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  openGraph: {
    title: "About | KMD Interiors Pvt. Ltd.",
    description: DESCRIPTION,
    images: [{ url: "/projects/residence-passages.webp", width: 1072, height: 566, alt: "Residence entrance passages finished in fluted timber, backlit onyx and etched glass" }],
  },
};

const STORY_PHOTO = getPhoto("residence-passages");

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-heading" className="wrapper page-head">
        <h1 id="about-heading" className="display max-w-5xl" data-reveal="words-load"><SplitWords text="For over 11 years, our team has designed, made and fitted luxury interiors across India." /></h1>
        <p className="lede" data-reveal="fade">KMD Interior works from an office, a factory and an experience centre in Mumbai, with its own craftsmen, supervisors, project managers and associated designers.</p>
      </section>

      <section className="wrapper pb-[var(--space-section)]" aria-labelledby="story-heading">
        <figure>
          <Photo photo={STORY_PHOTO} sizes="(min-width: 1500px) 1344px, calc(100vw - 48px)" natural className="w-full" />
          <figcaption className="note mt-3">{STORY_PHOTO.caption}</figcaption>
        </figure>
        <div className="section-head mt-16 !items-start">
          <h2 id="story-heading" className="heading" data-reveal="words"><SplitWords text="Carpentry is where the firm began, and it is still the craft at the centre of every project." /></h2>
          <div className="body-copy">
            {COMPANY_STORY.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <Statistics />

      {/* Portrait and message from the 2026 company profile (page 79), quoted as written. */}
      <section aria-labelledby="md-heading" className="wrapper section border-t border-rule">
        <div className="quote-grid">
          <Image src="/brand/manish-suthar.webp" width={960} height={960} alt="Manish Suthar, Managing Director and CEO of KMD Interiors, seated at his desk" sizes="(min-width: 768px) 30vw, 70vw" className="w-full max-w-sm" />
          <figure data-reveal="fade">
            <h2 id="md-heading" className="sr-only">A message from our managing director</h2>
            <blockquote>
              <p>“Earning the respect and support of our clients has been a lifelong endeavour. Our team is dedicated to superior workmanship that fulfils every client’s vision. We look forward to being associated with you.”</p>
            </blockquote>
            <figcaption className="note">Manish Suthar, Managing Director and CEO</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="team-heading" className="wrapper section border-t border-rule">
        <h2 id="team-heading" className="heading mb-12" data-reveal="words"><SplitWords text="Three people lead our design, projects and the company as a whole." /></h2>
        <ul className="sector-list">
          {TEAM.map((member) => (
            <li key={member.name}>
              <h3 className="subheading">{member.name}</h3>
              <p className="body-copy">{member.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <FinalCta />
    </>
  );
}

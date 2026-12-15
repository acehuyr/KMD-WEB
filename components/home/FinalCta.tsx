import Link from "next/link";
import { SITE_CONTACT } from "@/content/contact";
import { SplitWords } from "@/components/motion/SplitWords";

export function FinalCta() {
  return (
    <section className="closing wrapper section" aria-labelledby="final-cta-heading">
      <div className="closing-inner">
        <h2 id="final-cta-heading" className="heading" data-reveal="words"><SplitWords text="Share your drawings, scope and target schedule, and we will come back with a plan." /></h2>
        <div data-reveal="fade">
          <p className="body-copy">We take on projects in India and abroad. You can call us, email us or send the enquiry form.</p>
          <div className="hero-actions">
            <Link href="/contact" className="button">Start a project</Link>
            <a href={`tel:${SITE_CONTACT.phoneTel}`} className="button-outline">Call {SITE_CONTACT.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

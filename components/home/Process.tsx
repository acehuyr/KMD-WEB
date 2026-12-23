import { PROCESS } from "@/content/process";
import { SplitWords } from "@/components/motion/SplitWords";

/**
 * The six stages down one line. The line darkens as the reader scrolls, to
 * show how far along the job is (CSS only, see .process-steps); without
 * scroll-driven animation or with reduced motion it is simply drawn in full.
 */
export function Process() {
  return (
    <section id="process" className="wrapper section process" aria-labelledby="process-heading">
      <div className="process-intro">
        <h2 id="process-heading" className="heading" data-reveal="words"><SplitWords text="From the first brief to handover, you deal with one team." /></h2>
        <p className="body-copy">Our own people do the drawings, the factory work and the site work, so you are never passed from one contractor to another.</p>
      </div>
      <ol className="process-steps">
        {PROCESS.map((stage) => (
          <li key={stage.title}>
            <h3 className="subheading">{stage.title}</h3>
            <p className="body-copy">{stage.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

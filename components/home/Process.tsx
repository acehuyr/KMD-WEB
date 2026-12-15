import { PROCESS } from "@/content/process";
import { SplitWords } from "@/components/motion/SplitWords";

export function Process() {
  return (
    <section id="process" className="wrapper section" aria-labelledby="process-heading">
      <div className="section-head">
        <h2 id="process-heading" className="heading" data-reveal="words"><SplitWords text="One accountable team takes your project from the first brief to handover." /></h2>
        <p className="body-copy" data-reveal="fade">Design, manufacturing and site execution all happen under one roof, so you deal with the same people from start to finish.</p>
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

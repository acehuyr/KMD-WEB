import { SECTORS } from "@/content/expertise";
import { SplitWords } from "@/components/motion/SplitWords";

export function Expertise() {
  return (
    <section id="expertise" className="wrapper section" aria-labelledby="expertise-heading">
      <div className="section-head">
        <h2 id="expertise-heading" className="heading" data-reveal="words"><SplitWords text="We work on homes, offices and hotels, and on the spaces developers use to sell homes." /></h2>
      </div>
      <ul className="sector-list">
        {SECTORS.map((sector) => (
          <li key={sector.title}>
            <h3 className="subheading">{sector.title}</h3>
            <p className="body-copy">{sector.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

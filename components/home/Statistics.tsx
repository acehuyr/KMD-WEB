import { COMPANY_STATS } from "@/content/company";
import { SplitWords } from "@/components/motion/SplitWords";

/** The company profile's figures (content/company.ts), shown as written. */
export function Statistics() {
  return (
    <section className="wrapper section" aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="heading mb-12" data-reveal="words"><SplitWords text="In over 11 years our team has delivered more than 100 projects." /></h2>
      <ul className="stats">
        {COMPANY_STATS.map((stat) => (
          <li key={stat.label}>
            <strong>{stat.value}{stat.suffix}</strong>
            <span className="note">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

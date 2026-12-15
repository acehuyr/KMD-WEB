import { TESTIMONIALS } from "@/content/testimonials";
import { SplitWords } from "@/components/motion/SplitWords";

/** All four client quotes at once: nothing hidden behind a carousel. */
export function Testimonials() {
  return (
    <section className="wrapper section border-t border-rule" aria-labelledby="testimonials-heading">
      <div className="section-head">
        <h2 id="testimonials-heading" className="heading" data-reveal="words"><SplitWords text="Here is what four of our clients said about working with us." /></h2>
      </div>
      <div className="stories-grid">
        {TESTIMONIALS.map((testimonial) => (
          <figure key={testimonial.name}>
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption className="note">
              {testimonial.name}{testimonial.detail && `, ${testimonial.detail.toLowerCase()}`}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

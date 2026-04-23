import { TESTIMONIALS } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export function SectionTestimonials() {
  return (
    <section className="sec testimonials-sec" id="testimonials">
      <Reveal className="sec-head center">
        <span className="mono sec-label">Kind Words</span>
        <h2>
          What clients <em>say</em>
        </h2>
      </Reveal>
      <div className="testimonials-grid">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={i} delay={i * 60} className="test-card">
            <div className="test-stars">★★★★★</div>
            <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
            <div className="test-attr">
              <span className="test-name">{t.name}</span>
              <span className="test-type mono">{t.type}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

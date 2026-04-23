import { ABOUT, SITE } from "@/lib/data";
import { Placeholder } from "@/components/placeholder";
import { Reveal } from "@/components/reveal";

export function SectionAbout() {
  return (
    <section className="sec about-sec" id="about">
      <div className="about-grid">
        <Reveal className="about-photo">
          <Placeholder
            tone={ABOUT.phTone}
            label={ABOUT.phLabel}
            kind="PORTRAIT"
            src={ABOUT.image}
            alt={ABOUT.phLabel}
          />
        </Reveal>
        <Reveal className="about-text" delay={80}>
          <span className="mono sec-label">About</span>
          <h2>{ABOUT.headline}</h2>
          {ABOUT.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="about-sig">
            <span className="about-sig-name">{SITE.name}</span>
            <span className="mono about-sig-loc">{SITE.location}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

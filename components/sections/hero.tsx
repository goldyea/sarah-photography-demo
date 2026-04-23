"use client";

import { SITE } from "@/lib/data";
import { Placeholder } from "@/components/placeholder";

export function SectionHero({ onNav }: { onNav: (id: string) => void }) {
  const [first, ...rest] = SITE.name.split(" ");
  return (
    <section className="hero" id="hero">
      <div className="hero-badge mono">
        {SITE.specialty} · {SITE.location}
      </div>
      <h1 className="hero-title">
        {first}
        <br />
        <em>{rest.join(" ")}</em>
        <span className="hero-dot">.</span>
      </h1>
      <p className="hero-sub">{SITE.heroSub}</p>
      <div className="hero-ctas">
        <button className="btn btn-primary" onClick={() => onNav("contact")}>
          Book a session <span className="arr">→</span>
        </button>
        <button className="btn btn-ghost" onClick={() => onNav("gallery")}>
          View portfolio
        </button>
      </div>
      <div className="hero-image">
        <Placeholder
          tone="tone-warm"
          label="Hero · signature image"
          kind="HERO / WIDE"
          src={SITE.heroImage}
          alt={`${SITE.name} — ${SITE.specialty}`}
        />
      </div>
    </section>
  );
}

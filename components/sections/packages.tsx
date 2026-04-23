"use client";

import { PACKAGES } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export function SectionPackages({ onNav }: { onNav: (id: string) => void }) {
  return (
    <section className="sec packages-sec" id="packages">
      <Reveal className="sec-head center">
        <span className="mono sec-label">Investment</span>
        <h2>
          Session <em>packages</em>
        </h2>
        <p className="sec-sub">
          All packages include professional editing, an online gallery, and a full print release.
        </p>
      </Reveal>
      <div className="packages-grid">
        {PACKAGES.map((pkg, i) => (
          <Reveal
            key={pkg.name}
            delay={i * 60}
            className={`pkg-card ${pkg.popular ? "pkg-popular" : ""}`}
          >
            {pkg.popular && <div className="pkg-badge mono">Most Popular</div>}
            <div className="pkg-name">{pkg.name}</div>
            <div className="pkg-price">{pkg.price}</div>
            <div className="pkg-meta mono">
              {pkg.duration} · {pkg.photos}
            </div>
            <ul className="pkg-features">
              {pkg.features.map((f, j) => (
                <li key={j}>{f}</li>
              ))}
            </ul>
            <div className="pkg-note mono">{pkg.note}</div>
            <button
              className="btn btn-primary pkg-btn"
              onClick={() => onNav("contact")}
            >
              Book {pkg.name} <span className="arr">→</span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

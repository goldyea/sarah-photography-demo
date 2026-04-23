"use client";

import { useEffect, useState } from "react";
import { GALLERY } from "@/lib/data";
import { Placeholder } from "@/components/placeholder";
import { Reveal } from "@/components/reveal";

export function SectionGallery() {
  const [lb, setLb] = useState<number | null>(null);

  useEffect(() => {
    if (lb === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      if (e.key === "ArrowRight") setLb((i) => ((i ?? 0) + 1) % GALLERY.length);
      if (e.key === "ArrowLeft") setLb((i) => ((i ?? 0) - 1 + GALLERY.length) % GALLERY.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lb]);

  return (
    <section className="sec gallery-sec" id="gallery">
      <Reveal className="sec-head">
        <span className="mono sec-label">Portfolio</span>
        <h2>
          Selected <em>work</em>
        </h2>
      </Reveal>
      <div className="masonry">
        {GALLERY.map((img, i) => (
          <Reveal key={img.id} delay={i * 30} className={`masonry-item ${img.ar}`}>
            <div className="masonry-img" onClick={() => setLb(i)}>
              <div className="masonry-fig mono">Fig. {img.fig}</div>
              <Placeholder
                tone={img.tone}
                label={img.label}
                kind={img.kind}
                src={img.src}
                alt={img.label}
              />
              <div className="masonry-hover mono">View ↗</div>
            </div>
          </Reveal>
        ))}
      </div>

      {lb !== null && (
        <div
          className="lightbox"
          onClick={(e) => {
            const target = e.target as HTMLElement;
            if (target === e.currentTarget || target.closest(".lb-close")) setLb(null);
          }}
        >
          <div className="lb-top">
            <span className="mono">{GALLERY[lb].label}</span>
            <span className="mono">
              {lb + 1} / {GALLERY.length}
            </span>
            <button className="lb-close mono" onClick={() => setLb(null)}>
              Close ✕
            </button>
          </div>
          <div className="lb-stage">
            <button
              className="lb-arrow"
              onClick={() => setLb((lb - 1 + GALLERY.length) % GALLERY.length)}
            >
              ←
            </button>
            <div className="lb-image">
              {GALLERY[lb].src ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  className="lb-img"
                  src={GALLERY[lb].src}
                  alt={GALLERY[lb].label}
                />
              ) : (
                <Placeholder
                  tone={GALLERY[lb].tone}
                  label={GALLERY[lb].label}
                  kind={GALLERY[lb].kind}
                  showFrame={false}
                />
              )}
            </div>
            <button
              className="lb-arrow"
              onClick={() => setLb((lb + 1) % GALLERY.length)}
            >
              →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

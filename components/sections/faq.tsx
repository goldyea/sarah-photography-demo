"use client";

import { useState } from "react";
import { FAQ } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export function SectionFAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="sec faq-sec" id="faq">
      <Reveal className="sec-head center">
        <span className="mono sec-label">FAQ</span>
        <h2>
          Common <em>questions</em>
        </h2>
      </Reveal>
      <div className="faq-list">
        {FAQ.map((f, i) => (
          <div key={i} className={`faq-item ${open === i ? "faq-open" : ""}`}>
            <button
              className="faq-q"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span>{f.q}</span>
              <span className="faq-icon">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && (
              <div className="faq-a">
                <p>{f.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/data";

const LINKS: [string, string][] = [
  ["gallery", "Portfolio"],
  ["about", "About"],
  ["packages", "Pricing"],
  ["contact", "Contact"],
];

export function Nav({ onNav }: { onNav: (id: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <header className={`topbar ${scrolled ? "topbar-scrolled" : ""}`}>
      <div className="topbar-inner">
        <button className="topbar-brand" onClick={() => onNav("hero")}>
          {SITE.name}
        </button>
        <nav className="topbar-nav">
          {LINKS.map(([id, label]) => (
            <button key={id} className="mono" onClick={() => onNav(id)}>
              {label}
            </button>
          ))}
        </nav>
        <button
          className="btn btn-primary btn-sm topbar-cta"
          onClick={() => onNav("contact")}
        >
          Book now
        </button>
      </div>
    </header>
  );
}

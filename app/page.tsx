"use client";

import { useCallback, useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/config";
import { type VariantId, VARIANTS } from "@/lib/variants";
import { Nav } from "@/components/nav";
import { TweaksPanel } from "@/components/tweaks-panel";
import { SectionHero } from "@/components/sections/hero";
import { SectionGallery } from "@/components/sections/gallery";
import { PullQuote } from "@/components/sections/pull-quote";
import { SectionAbout } from "@/components/sections/about";
import { SectionProcess } from "@/components/sections/process";
import { SectionPackages } from "@/components/sections/packages";
import { SectionTestimonials } from "@/components/sections/testimonials";
import { SectionFAQ } from "@/components/sections/faq";
import { SectionContact } from "@/components/sections/contact";
import { SectionFooter } from "@/components/sections/footer";

const VALID: ReadonlySet<string> = new Set(VARIANTS.map((v) => v.id));

function readInitialVariant(): VariantId {
  if (typeof window === "undefined") return SITE_CONFIG.defaultVariant;
  const params = new URLSearchParams(window.location.search);
  const urlVariant = params.get("variant");
  if (urlVariant && VALID.has(urlVariant)) return urlVariant as VariantId;
  try {
    const stored = localStorage.getItem("ph_variant");
    if (stored && VALID.has(stored)) return stored as VariantId;
  } catch {}
  return SITE_CONFIG.defaultVariant;
}

function readInitialPanelVisible(): boolean {
  if (typeof window === "undefined") return SITE_CONFIG.showTweaksPanel;
  const params = new URLSearchParams(window.location.search);
  if (params.get("tweaks") === "1") return true;
  if (params.get("tweaks") === "0") return false;
  return SITE_CONFIG.showTweaksPanel;
}

export default function Page() {
  const [variant, setVariantState] = useState<VariantId>(SITE_CONFIG.defaultVariant);
  const [panelVisible, setPanelVisible] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setVariantState(readInitialVariant());
    setPanelVisible(readInitialPanelVisible());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.body.dataset.variant = variant;
  }, [variant, hydrated]);

  const setVariant = (v: VariantId) => {
    setVariantState(v);
    try {
      localStorage.setItem("ph_variant", v);
    } catch {}
  };

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  return (
    <>
      <Nav onNav={scrollTo} />
      <main className="main">
        <SectionHero onNav={scrollTo} />
        <SectionGallery />
        <PullQuote />
        <SectionAbout />
        <SectionProcess />
        <SectionPackages onNav={scrollTo} />
        <SectionTestimonials />
        <SectionFAQ />
        <SectionContact />
      </main>
      <SectionFooter />
      {panelVisible && (
        <TweaksPanel
          variant={variant}
          setVariant={setVariant}
          onClose={() => setPanelVisible(false)}
        />
      )}
    </>
  );
}

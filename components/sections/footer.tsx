import { SITE } from "@/lib/data";

export function SectionFooter() {
  return (
    <footer className="foot" id="footer">
      <div className="foot-inner">
        <div className="foot-brand">
          {SITE.name}
          <span className="foot-dot">.</span>
        </div>
        <div className="foot-links mono">
          <span>{SITE.email}</span>
          <span>{SITE.instagram}</span>
          <span>{SITE.location}</span>
        </div>
        <div className="foot-copy mono">
          © {new Date().getFullYear()} {SITE.name} · All rights reserved
        </div>
      </div>
    </footer>
  );
}

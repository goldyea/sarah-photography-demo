# Photographer Portfolio Template

Family photographer one-page portfolio site, built from the Claude Design handoff.
4 visual variants (editorial, quiet, monograph, zine) switchable via the Tweaks panel.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Per-client customization

1. **Swap content** — edit [`lib/data.ts`](lib/data.ts): SITE, GALLERY, ABOUT, PROCESS, PACKAGES, TESTIMONIALS, FAQ.
2. **Lock a variant** — edit [`lib/config.ts`](lib/config.ts):
   - Set `defaultVariant` to the one the client picked (`"editorial" | "quiet" | "mono" | "zine"`).
   - Set `showTweaksPanel: false` so the switcher is hidden on their deployed site.
3. **Wire the contact form** — [`components/sections/contact.tsx`](components/sections/contact.tsx) has a `TODO` marker. Point it at `/api/lead` and send via Resend.

## Sales demo mode

URL params override config so one deployment can be both your demo reel and the client's locked site:

- `?tweaks=1` — force-show the variant switcher (for prospect demos)
- `?variant=mono` — preview a specific variant
- `?tweaks=0` — force-hide the panel

## Structure

- `app/` — Next.js App Router (layout, page, global CSS)
- `components/nav.tsx`, `components/placeholder.tsx`, `components/reveal.tsx`, `components/tweaks-panel.tsx`
- `components/sections/*.tsx` — 9 sections + footer, one file each
- `lib/data.ts` — all content (edit this per client)
- `lib/variants.ts` — variant registry
- `lib/config.ts` — per-site config

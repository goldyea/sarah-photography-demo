import type { VariantId } from "./variants";

export const SITE_CONFIG = {
  // Variant shipped by default. Change per client once they pick their direction.
  defaultVariant: "editorial" satisfies VariantId as VariantId,

  // Show the 4-variant switcher (bottom-right panel).
  // true  = demo mode for sales (prospect picks their favorite)
  // false = client deliverable (locked to defaultVariant)
  // Also togglable at runtime via ?tweaks=1 in the URL.
  showTweaksPanel: true,
};

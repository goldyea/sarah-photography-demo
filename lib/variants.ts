export type VariantId = "editorial" | "quiet" | "mono" | "zine";

export type Variant = {
  id: VariantId;
  name: string;
  sub: string;
};

export const VARIANTS: Variant[] = [
  { id: "editorial", name: "Editorial", sub: "Cream · serif" },
  { id: "quiet", name: "Quiet", sub: "White · sans" },
  { id: "mono", name: "Monograph", sub: "Dark · large" },
  { id: "zine", name: "Index Zine", sub: "Bold · red" },
];

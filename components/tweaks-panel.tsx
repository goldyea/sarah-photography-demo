"use client";

import { VARIANTS, type VariantId } from "@/lib/variants";

type Props = {
  variant: VariantId;
  setVariant: (v: VariantId) => void;
  onClose: () => void;
};

export function TweaksPanel({ variant, setVariant, onClose }: Props) {
  return (
    <div className="tweaks">
      <div className="tweaks-hd">
        <div className="tweaks-t mono">Tweaks · Direction</div>
        <button className="tweaks-close mono" onClick={onClose}>
          Hide
        </button>
      </div>
      <div className="tweaks-opts">
        {VARIANTS.map((v) => (
          <button
            key={v.id}
            aria-pressed={variant === v.id}
            onClick={() => setVariant(v.id)}
          >
            <span className="tweaks-n">{v.name}</span>
            {v.sub}
          </button>
        ))}
      </div>
    </div>
  );
}

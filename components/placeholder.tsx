type PlaceholderProps = {
  tone?: string;
  label?: string;
  kind?: string;
  showFrame?: boolean;
  src?: string;
  alt?: string;
};

export function Placeholder({
  tone = "tone-warm",
  label = "Image",
  kind = "PHOTO",
  showFrame = true,
  src,
  alt,
}: PlaceholderProps) {
  if (src) {
    return (
      <div className={`ph ph-has-image ${tone}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ph-img" src={src} alt={alt ?? label} loading="lazy" />
      </div>
    );
  }
  return (
    <div className={`ph ${tone}`}>
      {showFrame && <div className="phframe" />}
      <div className="phlabel">
        <span className="l">{label}</span>
        <span className="r">{kind}</span>
      </div>
    </div>
  );
}

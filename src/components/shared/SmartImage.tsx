import { useState, type ImgHTMLAttributes } from "react";

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

/** An <img> that degrades to an elegant placeholder instead of a broken-image icon when the source is missing. */
export default function SmartImage({ fallbackLabel, className = "", src, alt, ...rest }: SmartImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-noir-800 via-noir-900 to-crimson-950/40 ${className}`}
        role="img"
        aria-label={alt || fallbackLabel || "Image coming soon"}
      >
        <div className="flex flex-col items-center gap-2 px-4 text-center text-ivory-dim/40">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21s-6.716-4.35-9.428-8.06C.86 10.42 1.2 6.9 4.05 5.1c2.53-1.6 5.1-.6 6.95 1.5 1.85-2.1 4.42-3.1 6.95-1.5 2.85 1.8 3.19 5.32 1.48 7.84C18.716 16.65 12 21 12 21z" />
          </svg>
          <span className="text-[11px] uppercase tracking-[0.15em]">{fallbackLabel || "Image coming soon"}</span>
        </div>
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} onError={() => setErrored(true)} loading="lazy" {...rest} />;
}

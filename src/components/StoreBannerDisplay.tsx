import { useState } from "react";

type StoreBannerVariant = "card" | "store" | "preview";

type StoreBannerDisplayProps = {
  src?: string | null;
  alt: string;
  variant?: StoreBannerVariant;
  className?: string;
  fallbackText?: string;
};

const variantClasses: Record<StoreBannerVariant, string> = {
  card: "h-[76px] sm:h-[92px]",
  store: "h-[clamp(112px,30vw,220px)] sm:h-[clamp(150px,24vw,240px)]",
  preview: "h-[clamp(112px,32vw,220px)] max-h-[220px] sm:h-[220px]",
};

const bannerBackground =
  "bg-[radial-gradient(circle_at_82%_18%,rgba(255,221,115,.42),transparent_32%),linear-gradient(115deg,#26005f,#5b16a8_58%,#8b45d6)]";

export function StoreBannerDisplay({
  src,
  alt,
  variant = "card",
  className = "",
  fallbackText,
}: StoreBannerDisplayProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const hasImage = typeof src === "string" && src.trim().length > 0;
  const imageFailed = hasImage && failedSource === src;
  const showImage = hasImage && !imageFailed;

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden ${bannerBackground} ${variantClasses[variant]} ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading={variant === "card" ? "lazy" : "eager"}
          decoding="async"
          className="relative z-[1] h-full w-full object-contain px-2 py-1.5 drop-shadow-sm"
          onError={() => setFailedSource(src ?? null)}
        />
      ) : fallbackText ? (
        <span
          role="status"
          aria-live="polite"
          className="relative z-[1] px-3 text-center text-[9px] font-bold tracking-[.18em] text-white/75"
        >
          {fallbackText}
        </span>
      ) : null}
    </div>
  );
}

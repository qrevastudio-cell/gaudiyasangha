import { useState, type ReactNode } from "react";

interface ImagePlaceholderProps {
  src?: string;
  alt: string;
  aspectRatio?: string;
  className?: string;
  label?: string;
  asBackground?: boolean;
  children?: ReactNode;
  variant?: "navy" | "cream";
}

const SHOW_DEV_LABELS =
  import.meta.env.VITE_SHOW_PLACEHOLDER_LABELS !== "false";

/**
 * Reusable image container that renders an approved photograph when `src` is
 * provided and falls back to a calm architectural placeholder without broken
 * image icons when `src` is empty or fails to load.
 */
export function ImagePlaceholder({
  src,
  alt,
  aspectRatio = "16/9",
  className = "",
  label,
  asBackground = false,
  children,
  variant = "navy",
}: ImagePlaceholderProps) {
  const [hasError, setHasError] = useState(false);
  const hasValidImage = Boolean(src && src.trim().length > 0 && !hasError);

  const surfaceClasses =
    variant === "cream"
      ? "bg-[#0E1C42]/8 border-[#010737]/20 text-[#010737]/70"
      : "bg-[#0E1C42] border-[#FCF2D1]/15 text-[#FCF2D1]/65";

  if (asBackground) {
    return (
      <div
        className={`relative overflow-hidden ${
          hasValidImage ? "" : surfaceClasses
        } ${className}`}
      >
        {hasValidImage ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setHasError(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            aria-label={alt}
            className="absolute inset-0 flex items-center justify-center"
            style={{
              backgroundImage:
                variant === "cream"
                  ? "radial-gradient(circle at 50% 40%, rgba(34,57,110,0.12), rgba(1,7,55,0.04))"
                  : "radial-gradient(circle at 50% 40%, rgba(34,57,110,0.45), rgba(1,7,55,0.96))",
            }}
          >
            {SHOW_DEV_LABELS && label && (
              <span className="border border-current/25 px-3 py-1 text-[10px] uppercase tracking-[0.22em] opacity-60">
                {label}
              </span>
            )}
          </div>
        )}
        {children}
      </div>
    );
  }

  return (
    <div
      style={{ aspectRatio }}
      className={`relative w-full overflow-hidden border ${surfaceClasses} ${className}`}
    >
      {hasValidImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
          style={{
            backgroundImage:
              variant === "cream"
                ? "linear-gradient(135deg, rgba(14,28,66,0.06) 0%, rgba(34,57,110,0.12) 100%)"
                : "linear-gradient(135deg, rgba(14,28,66,0.85) 0%, rgba(34,57,110,0.55) 100%)",
          }}
        >
          <div className="h-8 w-8 border border-current/30 mb-3 flex items-center justify-center">
            <span className="block h-1.5 w-1.5 bg-current/45" />
          </div>
          {SHOW_DEV_LABELS && (
            <p className="text-[10px] uppercase tracking-[0.22em] max-w-xs leading-relaxed">
              {label ?? alt}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

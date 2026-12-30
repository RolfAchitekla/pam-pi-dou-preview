import { twClassNames } from "../utils";

export interface BrandMarkProps {
  tone?: "on-light" | "on-dark";
  size?: "sm" | "md" | "lg";
  showHouse?: boolean;
  className?: string;
}

/**
 * Simplified unified Pam Pi Dou wordmark:
 * Keeps the signature chili pepper replacing the "i" dot of "Pi"
 * while ensuring strong legibility and respecting contrast rules:
 * - On cream: Noir fumé (#14110F) text + Rouge piment (#B3191E) chili
 * - On dark: Or maïs (#E0A63A) text + Vert/Or contrast stem
 */
export function BrandMark({
  tone = "on-light",
  size = "md",
  showHouse = true,
  className,
}: BrandMarkProps) {
  const isDark = tone === "on-dark";
  return (
    <span className={twClassNames("inline-flex flex-col leading-none select-none", className)}>
      <span
        className={twClassNames(
          "font-display inline-flex items-baseline tracking-tight",
          isDark ? "text-brand-gold" : "text-brand-smoke",
          size === "sm" && "text-lg",
          size === "md" && "text-2xl",
          size === "lg" && "text-4xl sm:text-5xl"
        )}
      >
        <span>Pam&nbsp;P</span>
        <span className="relative inline-flex flex-col items-center mx-[0.02em]">
          <svg
            aria-hidden="true"
            viewBox="0 0 18 22"
            className={twClassNames(
              "inline-block -mb-[0.14em] transition-transform duration-300",
              size === "sm" && "w-3 h-4",
              size === "md" && "w-4 h-5",
              size === "lg" && "w-6 h-8"
            )}
          >
            {/* Chili stem in lime green */}
            <path
              d="M9 1.5C9.4 3.4 10 4.6 10.6 5.6"
              stroke={isDark ? "#9DC684" : "#4F7A3A"}
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Pepper body replacing the "i" dot & stem */}
            <path
              d="M10.4 6.2C13.4 6.5 14.6 9.8 13.6 13.6C12.7 17 10.2 19.6 7.2 20.6C5.9 21 5.1 20 5.6 18.8C7.1 15.2 7.8 11.4 7.7 8.4C7.7 6.9 8.9 6.05 10.4 6.2Z"
              fill={isDark ? "#E0A63A" : "#B3191E"}
            />
            <path
              d="M10.5 8.2C11.4 9.5 11.3 12 10.3 14.3"
              stroke={isDark ? "#14110F" : "#FBF4E6"}
              strokeOpacity="0.35"
              strokeWidth="1.1"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <span className="sr-only">i</span>
          <span
            className={twClassNames(
              "block rounded-[2px]",
              isDark ? "bg-brand-gold" : "bg-brand-smoke",
              size === "sm" && "w-[0.22em] h-[0.42em] mt-[0.06em]",
              size === "md" && "w-[0.22em] h-[0.44em] mt-[0.06em]",
              size === "lg" && "w-[0.20em] h-[0.44em] mt-[0.04em]"
            )}
            aria-hidden="true"
          />
        </span>
        <span>&nbsp;Dou</span>
      </span>
      {showHouse && (
        <span
          className={twClassNames(
            "font-sans font-medium tracking-wider uppercase mt-1",
            isDark ? "text-brand-muted-dark" : "text-brand-muted",
            size === "sm" && "text-[9px]",
            size === "md" && "text-[10px]",
            size === "lg" && "text-xs"
          )}
        >
          par La Maison de Yanoue
        </span>
      )}
    </span>
  );
}

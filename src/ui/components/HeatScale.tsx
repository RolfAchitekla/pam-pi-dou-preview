import { Flame } from "lucide-react";
import { twClassNames } from "../utils";

export interface HeatScaleProps {
  level?: number; // 1 to 5
  max?: number;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function HeatScale({
  level = 3,
  max = 5,
  label = "Piquant équilibré — du goût avant le feu",
  compact = false,
  className,
}: HeatScaleProps) {
  return (
    <div
      className={twClassNames(
        "inline-flex flex-wrap items-center gap-2.5",
        compact ? "text-xs" : "text-sm",
        className
      )}
      aria-label={`Niveau de piquant ${level} sur ${max}`}
    >
      <span className="inline-flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, idx) => {
          const active = idx < level;
          return (
            <Flame
              key={idx}
              className={twClassNames(
                compact ? "h-3.5 w-3.5" : "h-4 w-4",
                active
                  ? "fill-brand-chili text-brand-chili"
                  : "text-brand-smoke/20"
              )}
              aria-hidden="true"
            />
          );
        })}
      </span>
      <span className="font-semibold text-brand-smoke">
        {level}/{max}
      </span>
      {!compact && <span className="text-brand-muted">· {label}</span>}
    </div>
  );
}

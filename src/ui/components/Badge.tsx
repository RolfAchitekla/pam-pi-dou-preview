import React from "react";
import { twClassNames } from "../utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "chili" | "lime" | "smoke" | "gold-on-dark" | "kraft";
  icon?: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(
    { variant = "smoke", icon, className, children, ...otherProps },
    ref
  ) {
    return (
      <span
        ref={ref}
        className={twClassNames(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
          variant === "chili" && "bg-brand-chili text-brand-cream",
          variant === "lime" && "bg-brand-lime-soft text-brand-lime border border-brand-lime/20",
          variant === "smoke" && "bg-brand-smoke/10 text-brand-smoke",
          variant === "gold-on-dark" && "bg-brand-gold text-brand-smoke",
          variant === "kraft" && "bg-brand-cream-deep text-brand-smoke border border-brand-kraft/60",
          className
        )}
        {...otherProps}
      >
        {icon ? <span className="shrink-0">{icon}</span> : null}
        {children}
      </span>
    );
  }
);

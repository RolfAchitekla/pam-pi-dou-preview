import React from "react";
import { twClassNames } from "../utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "brand-primary"
    | "brand-gold"
    | "neutral-primary"
    | "neutral-secondary"
    | "ghost";
  size?: "small" | "medium" | "large";
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "brand-primary",
      size = "medium",
      className,
      icon,
      iconRight,
      children,
      type = "button",
      ...otherProps
    },
    ref
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={twClassNames(
          "inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-chili focus-visible:ring-offset-2 focus-visible:ring-offset-brand-cream disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]",
          variant === "brand-primary" &&
            "bg-brand-chili text-brand-cream shadow-card hover:bg-brand-chili-dark hover:shadow-lift",
          variant === "brand-gold" &&
            "bg-brand-gold text-brand-smoke shadow-card hover:bg-brand-gold-soft hover:shadow-lift",
          variant === "neutral-primary" &&
            "bg-brand-smoke text-brand-cream hover:bg-neutral-800",
          variant === "neutral-secondary" &&
            "border border-brand-smoke/20 bg-brand-cream-card text-brand-smoke hover:border-brand-smoke/50 hover:bg-brand-cream-deep/60",
          variant === "ghost" &&
            "bg-transparent text-brand-smoke hover:bg-brand-smoke/5",
          size === "small" && "h-9 px-4 text-sm",
          size === "medium" && "h-11 px-5 text-sm sm:text-base",
          size === "large" && "h-13 py-3.5 px-7 text-base",
          className
        )}
        {...otherProps}
      >
        {icon ? <span className="shrink-0">{icon}</span> : null}
        {children}
        {iconRight ? <span className="shrink-0">{iconRight}</span> : null}
      </button>
    );
  }
);

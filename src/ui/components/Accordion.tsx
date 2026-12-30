import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { twClassNames } from "../utils";

export interface AccordionItemProps {
  id: string;
  trigger: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export function AccordionItem({
  id,
  trigger,
  children,
  defaultOpen = false,
  className,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={twClassNames(
        "border-b border-brand-smoke/12 last:border-b-0",
        className
      )}
    >
      <button
        id={id}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left font-sans text-base sm:text-lg font-semibold text-brand-smoke transition-colors hover:text-brand-chili focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-chili rounded-lg"
      >
        <span>{trigger}</span>
        <ChevronDown
          className={twClassNames(
            "h-5 w-5 shrink-0 text-brand-chili transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      <div
        className={twClassNames(
          "grid transition-all duration-200 ease-out",
          open ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="text-sm sm:text-base leading-relaxed text-brand-muted pr-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

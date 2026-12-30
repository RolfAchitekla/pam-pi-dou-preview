import { X, Check } from "lucide-react";
import { Badge, Button } from "../ui";
import { PRODUCT_FORMATS, type ProductFormat } from "../data/pamPiDouData";

interface FormatCompareModalProps {
  open: boolean;
  onClose: () => void;
  onSelectFormat: (format: ProductFormat) => void;
}

export function FormatCompareModal({
  open,
  onClose,
  onSelectFormat,
}: FormatCompareModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <div
        className="absolute inset-0 bg-brand-smoke/60 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-brand-cream p-5 sm:p-6 shadow-lift">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <Badge variant="kraft" className="mb-1.5">
              Comparateur rapide
            </Badge>
            <h3
              id="compare-modal-title"
              className="font-display text-2xl sm:text-3xl text-brand-smoke"
            >
              Quel format choisir ?
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le comparateur"
            className="rounded-full p-2 text-brand-smoke/70 hover:bg-brand-smoke/10 hover:text-brand-smoke"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {PRODUCT_FORMATS.map((fmt) => (
            <div
              key={fmt.id}
              className="flex flex-col rounded-2xl border border-brand-smoke/12 bg-brand-cream-card p-4 shadow-card"
            >
              <img
                src={fmt.image}
                alt={fmt.name}
                className="mb-3 aspect-[16/10] w-full rounded-xl object-cover"
              />
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  {fmt.volume}
                </span>
                {fmt.badge && (
                  <Badge variant={fmt.available ? "chili" : "kraft"}>
                    {fmt.badge}
                  </Badge>
                )}
              </div>
              <h4 className="font-display text-base sm:text-lg text-brand-smoke">{fmt.name}</h4>
              <p className="mt-0.5 font-bold text-brand-chili text-base">
                {fmt.priceLabel}
              </p>
              <p className="mt-1 text-xs text-brand-muted">{fmt.servings}</p>
              <ul className="mt-3 flex-1 space-y-1.5 border-t border-brand-smoke/10 pt-3 text-xs text-brand-smoke">
                {fmt.includes.map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-brand-lime mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <Button
                  size="small"
                  variant={fmt.available ? "brand-primary" : "neutral-secondary"}
                  className="w-full"
                  onClick={() => {
                    onClose();
                    onSelectFormat(fmt);
                  }}
                >
                  {fmt.available ? "Choisir — 20 $" : "Être informé"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

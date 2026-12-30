import { useState } from "react";
import { X, CheckCircle2, Phone } from "lucide-react";
import { Badge, Button } from "../ui";
import { BRAND, type ProductFormat } from "../data/pamPiDouData";

interface InterestModalProps {
  format: ProductFormat | null;
  onClose: () => void;
}

export function InterestModal({ format, onClose }: InterestModalProps) {
  const [contact, setContact] = useState("");
  const [sent, setSent] = useState(false);

  if (!format) return null;

  const handleClose = () => {
    setSent(false);
    setContact("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="interest-modal-title"
    >
      <div
        className="absolute inset-0 bg-brand-smoke/60 backdrop-blur-[2px]"
        onClick={handleClose}
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-brand-cream p-6 sm:p-7 shadow-lift">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fermer"
          className="absolute right-4 top-4 rounded-full p-2 text-brand-smoke/70 hover:bg-brand-smoke/10"
        >
          <X className="h-5 w-5" />
        </button>

        {sent ? (
          <div className="py-4 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-10 w-10 text-brand-lime" />
            <h3 className="font-display text-xl text-brand-smoke">
              Merci, c'est noté !
            </h3>
            <p className="text-sm text-brand-muted">
              Nous vous recontacterons dès que le tarif officiel de{" "}
              <strong>{format.name}</strong> sera confirmé (formulaire de
              démonstration).
            </p>
            <Button variant="neutral-primary" onClick={handleClose}>
              Fermer
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4"
          >
            <Badge variant="kraft">{format.priceLabel}</Badge>
            <div>
              <h3
                id="interest-modal-title"
                className="font-display text-2xl text-brand-smoke"
              >
                {format.name}
              </h3>
              <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">
                {format.description}
              </p>
            </div>
            <input
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Votre courriel ou numéro (ex. 514-...)"
              className="w-full rounded-xl border border-brand-smoke/20 bg-brand-cream-card px-4 py-3 text-sm text-brand-smoke placeholder:text-brand-muted/70 focus:border-brand-chili focus:outline-none focus:ring-2 focus:ring-brand-chili/20"
            />
            <Button type="submit" className="w-full">
              Recevoir le tarif en priorité
            </Button>
            <a
              href={BRAND.phoneHref}
              className="flex items-center justify-center gap-2 text-xs font-semibold text-brand-smoke/80 hover:text-brand-chili pt-1"
            >
              <Phone className="h-3.5 w-3.5" />
              Ou appelez directement le {BRAND.phoneDisplay}
            </a>
          </form>
        )}
      </div>
    </div>
  );
}

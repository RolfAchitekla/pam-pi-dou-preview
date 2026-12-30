import React, { useState } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  Gift,
  Truck,
  ShoppingBag,
  CheckCircle2,
  Phone,
  Sparkles,
} from "lucide-react";
import { Button, Badge, twClassNames } from "../ui";
import { BRAND, type FormatId, PRODUCT_FORMATS } from "../data/pamPiDouData";

export interface CartItem {
  formatId: FormatId;
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (formatId: FormatId, qty: number) => void;
  onAdd250ml: () => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onAdd250ml,
  onClear,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<"cueillette" | "livraison">(
    "cueillette"
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const subtotal = items.reduce((sum, item) => {
    const product = PRODUCT_FORMATS.find((p) => p.id === item.formatId);
    return sum + (product?.price ?? 0) * item.qty;
  }, 0);

  const progressPct = Math.min(
    100,
    Math.round((subtotal / BRAND.freeDeliveryThreshold) * 100)
  );
  const remainingForFreeDelivery = Math.max(
    0,
    BRAND.freeDeliveryThreshold - subtotal
  );
  const remainingForGift = Math.max(
    0,
    BRAND.goldenSpoonGiftThreshold - subtotal
  );

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    if (submitted) {
      onClear();
      setSubmitted(false);
      setName("");
      setPhone("");
    }
    onClose();
  };

  return (
    <div
      className={twClassNames(
        "fixed inset-0 z-50 transition-opacity duration-300",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      )}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-smoke/55 backdrop-blur-[2px]"
        onClick={resetAndClose}
      />

      {/* Drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Votre panier Pam Pi Dou"
        className={twClassNames(
          "absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-brand-cream shadow-drawer transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <header className="flex items-center justify-between border-b border-brand-smoke/10 px-6 py-4 bg-brand-cream-card">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-brand-chili" />
            <h2 className="font-display text-lg text-brand-smoke">Votre panier</h2>
          </div>
          <button
            id="cart-close-btn"
            type="button"
            onClick={resetAndClose}
            aria-label="Fermer le panier"
            className="rounded-full p-2 text-brand-smoke/70 transition-colors hover:bg-brand-smoke/10 hover:text-brand-smoke"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {/* Reward progress bar (Recette #3 — tunnel ludique) */}
        <div className="border-b border-brand-smoke/10 bg-brand-cream-deep/60 px-6 py-3.5">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-brand-smoke mb-2">
            <span className="inline-flex items-center gap-1.5">
              {remainingForGift > 0 ? (
                <>
                  <Gift className="h-3.5 w-3.5 text-brand-chili" />
                  Encore <strong>{remainingForGift} $</strong> pour la cuillère dorée offerte*
                </>
              ) : remainingForFreeDelivery > 0 ? (
                <>
                  <Truck className="h-3.5 w-3.5 text-brand-lime" />
                  Cuillère offerte* ! Encore <strong>{remainingForFreeDelivery} $</strong> pour la livraison gratuite*
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5 text-brand-lime" />
                  Cuillère dorée & livraison locale offertes* !
                </>
              )}
            </span>
            <span className="text-brand-muted">{progressPct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-brand-smoke/10">
            <div
              className="h-full rounded-full bg-brand-chili transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-brand-muted">
            *Paliers d'exemple pour la maquette — à valider avec La Maison de Yanoue.
          </p>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {submitted ? (
            <div className="rounded-2xl border border-brand-lime/30 bg-brand-lime-soft p-6 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-brand-lime" />
              <h3 className="font-display text-xl text-brand-smoke">
                Demande enregistrée (démo)
              </h3>
              <p className="text-sm text-brand-smoke/80 leading-relaxed">
                Merci{name ? ` ${name}` : ""} ! Votre panier de{" "}
                <strong>{subtotal} $</strong> en{" "}
                <strong>
                  {fulfillment === "cueillette"
                    ? "cueillette à Montréal"
                    : "livraison locale"}
                </strong>{" "}
                est prêt. Aucun paiement réel n'a été prélevé.
              </p>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-chili underline underline-offset-4"
              >
                <Phone className="h-4 w-4" />
                Confirmer au {BRAND.phoneDisplay}
              </a>
              <div className="pt-2">
                <Button variant="neutral-primary" onClick={resetAndClose}>
                  Retour au site
                </Button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-cream-deep">
                <ShoppingBag className="h-6 w-6 text-brand-muted" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-brand-smoke">
                  Votre panier est vide
                </p>
                <p className="text-sm text-brand-muted">
                  Ajoutez un pot de 250 ml pour goûter la tradition haïtienne.
                </p>
              </div>
              <Button onClick={onAdd250ml}>Ajouter 1 pot 250 ml — 20 $</Button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <ul className="space-y-3">
                {items.map((item) => {
                  const prod = PRODUCT_FORMATS.find((p) => p.id === item.formatId);
                  if (!prod) return null;
                  return (
                    <li
                      key={item.formatId}
                      className="flex gap-3.5 rounded-2xl border border-brand-smoke/10 bg-brand-cream-card p-3 shadow-card"
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold text-brand-smoke leading-snug">
                              {prod.name}
                            </h3>
                            <p className="text-xs text-brand-muted">{prod.volume}</p>
                          </div>
                          <span className="text-sm font-bold text-brand-smoke shrink-0">
                            {(prod.price ?? 0) * item.qty} $
                          </span>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <div className="inline-flex items-center rounded-full border border-brand-smoke/15 bg-brand-cream">
                            <button
                              type="button"
                              aria-label="Retirer un pot"
                              onClick={() => onUpdateQty(item.formatId, item.qty - 1)}
                              className="p-1.5 text-brand-smoke hover:text-brand-chili"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[1.5rem] text-center text-xs font-bold">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label="Ajouter un pot"
                              onClick={() => onUpdateQty(item.formatId, item.qty + 1)}
                              className="p-1.5 text-brand-smoke hover:text-brand-chili"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.formatId, 0)}
                            className="inline-flex items-center gap-1 text-xs text-brand-muted hover:text-brand-chili"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Retirer
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Cross-sell card (Recette #3/#4) */}
              {subtotal < BRAND.freeDeliveryThreshold && (
                <div className="rounded-2xl border border-dashed border-brand-kraft bg-brand-cream-card p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <Badge variant="kraft" className="mb-1">
                      Astuce duo
                    </Badge>
                    <p className="text-xs font-medium text-brand-smoke">
                      Un pour votre table, un à offrir (+20 $)
                    </p>
                  </div>
                  <Button size="small" variant="neutral-secondary" onClick={onAdd250ml}>
                    +1 pot
                  </Button>
                </div>
              )}

              {/* Fulfillment choice */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                  Mode de réception
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFulfillment("cueillette")}
                    className={twClassNames(
                      "rounded-xl border p-3 text-left transition-all",
                      fulfillment === "cueillette"
                        ? "border-brand-chili bg-brand-cream-card ring-1 ring-brand-chili"
                        : "border-brand-smoke/15 bg-brand-cream hover:border-brand-smoke/35"
                    )}
                  >
                    <span className="block text-sm font-bold text-brand-smoke">
                      Cueillette
                    </span>
                    <span className="block text-xs text-brand-muted">
                      Montréal · Gratuit
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment("livraison")}
                    className={twClassNames(
                      "rounded-xl border p-3 text-left transition-all",
                      fulfillment === "livraison"
                        ? "border-brand-chili bg-brand-cream-card ring-1 ring-brand-chili"
                        : "border-brand-smoke/15 bg-brand-cream hover:border-brand-smoke/35"
                    )}
                  >
                    <span className="block text-sm font-bold text-brand-smoke">
                      Livraison locale
                    </span>
                    <span className="block text-xs text-brand-muted">
                      Zone à confirmer
                    </span>
                  </button>
                </div>
              </div>

              {/* Express 1-minute form */}
              <form id="express-order-form" onSubmit={handleCheckout} className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                  Commande express (démo)
                </p>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre prénom / nom"
                  className="w-full rounded-xl border border-brand-smoke/20 bg-brand-cream-card px-4 py-2.5 text-sm text-brand-smoke placeholder:text-brand-muted/70 focus:border-brand-chili focus:outline-none focus:ring-2 focus:ring-brand-chili/20"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Téléphone (ex. 514-000-0000)"
                  className="w-full rounded-xl border border-brand-smoke/20 bg-brand-cream-card px-4 py-2.5 text-sm text-brand-smoke placeholder:text-brand-muted/70 focus:border-brand-chili focus:outline-none focus:ring-2 focus:ring-brand-chili/20"
                />
              </form>
            </>
          )}
        </div>

        {/* Sticky footer */}
        {!submitted && items.length > 0 && (
          <footer className="border-t border-brand-smoke/10 bg-brand-cream-card px-6 py-4 space-y-3">
            <div className="flex items-center justify-between text-base">
              <span className="font-medium text-brand-muted">Sous-total</span>
              <span className="font-display text-xl text-brand-smoke">
                {subtotal} $
              </span>
            </div>
            <Button
              type="submit"
              form="express-order-form"
              size="large"
              className="w-full"
            >
              Commander en moins d'une minute
            </Button>
            <p className="text-center text-[11px] text-brand-muted">
              Paiement par carte branché au lancement (Shopify). Démo interactive.
            </p>
          </footer>
        )}
      </aside>
    </div>
  );
}

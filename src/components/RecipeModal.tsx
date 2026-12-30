import { X, Clock, Utensils } from "lucide-react";
import { Badge, Button } from "../ui";
import type { RecipeItem } from "../data/pamPiDouData";

interface RecipeModalProps {
  recipe: RecipeItem | null;
  onClose: () => void;
  onOrderClick: () => void;
}

export function RecipeModal({ recipe, onClose, onOrderClick }: RecipeModalProps) {
  if (!recipe) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
    >
      <div
        className="absolute inset-0 bg-brand-smoke/60 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-brand-cream shadow-lift">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la recette"
          className="absolute right-4 top-4 z-20 rounded-full bg-brand-smoke/80 p-2 text-brand-cream hover:bg-brand-smoke"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="lime">{recipe.category}</Badge>
              {recipe.badge && <Badge variant="kraft">{recipe.badge}</Badge>}
              <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-muted">
                <Clock className="h-3.5 w-3.5" /> {recipe.duration}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-muted">
                <Utensils className="h-3.5 w-3.5" /> {recipe.spoons}
              </span>
            </div>
            <h3
              id="recipe-modal-title"
              className="font-display text-2xl sm:text-3xl text-brand-smoke"
            >
              {recipe.title}
            </h3>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              {recipe.summary}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl bg-brand-cream-card border border-brand-smoke/10 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-chili mb-3">
                Ingrédients
              </h4>
              <ul className="space-y-2 text-sm text-brand-smoke">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-lime" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-chili mb-3">
                Préparation express
              </h4>
              <ol className="space-y-3 text-sm text-brand-smoke">
                {recipe.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-smoke text-xs font-bold text-brand-gold">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-brand-smoke/10">
            <p className="text-xs text-brand-muted">
              Astuce : utilisez toujours une cuillère propre et sèche dans le pot.
            </p>
            <Button
              onClick={() => {
                onClose();
                onOrderClick();
              }}
            >
              Commander un pot — 20 $
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

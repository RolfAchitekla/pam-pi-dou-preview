import { useEffect, useState } from "react";
import {
  ShoppingBag,
  ArrowRight,
  Check,
  MapPin,
  Sparkles,
  Snowflake,
  Leaf,
  Award,
  Star,
  Phone,
  Camera,
  Scale,
  Clock,
  ChevronRight,
  Mail,
  CheckCircle2,
  Repeat,
} from "lucide-react";
import {
  Button,
  Badge,
  BrandMark,
  AccordionItem,
  HeatScale,
  twClassNames,
} from "./ui";
import { CartDrawer, type CartItem } from "./components/CartDrawer";
import { RecipeModal } from "./components/RecipeModal";
import { FormatCompareModal } from "./components/FormatCompareModal";
import { InterestModal } from "./components/InterestModal";
import {
  BRAND,
  type FormatId,
  PRODUCT_FORMATS,
  type ProductFormat,
  USAGE_CARDS,
  RECIPES,
  type RecipeItem,
  REVIEWS,
  FAQ_ITEMS,
} from "./data/pamPiDouData";

const GALLERY_THUMBS = [
  { src: "/images/hero-jar.jpg", alt: "Pot Pam Pi Dou 250 ml ouvert et cuillère dorée" },
  { src: "/images/gift-set.jpg", alt: "Coffret cadeau sac La Maison de Yanoue et ruban kraft" },
  { src: "/images/steak.jpg", alt: "Steak grillé nappé de confit de piment Pam Pi Dou" },
  { src: "/images/poisson.jpg", alt: "Poisson frit servi avec Pam Pi Dou et citron vert" },
];

export function App() {
  const [selectedFormatId, setSelectedFormatId] = useState<FormatId>("250ml");
  const [activeImage, setActiveImage] = useState<string>(GALLERY_THUMBS[0].src);
  const [recipeFilter, setRecipeFilter] = useState<
    "Toutes" | "Déguster" | "Mariner" | "Cuisiner"
  >("Toutes");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [monthlyReminder, setMonthlyReminder] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [interestFormat, setInterestFormat] = useState<ProductFormat | null>(null);
  const [activeRecipe, setActiveRecipe] = useState<RecipeItem | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSent, setNewsletterSent] = useState(false);

  const selectedFormat =
    PRODUCT_FORMATS.find((f) => f.id === selectedFormatId) ?? PRODUCT_FORMATS[0];

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const add250mlToCart = () => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.formatId === "250ml");
      if (existing) {
        return prev.map((i) =>
          i.formatId === "250ml" ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { formatId: "250ml", qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateCartQty = (formatId: FormatId, qty: number) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.formatId !== formatId));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.formatId === formatId ? { ...i, qty } : i))
    );
  };

  const handleSelectFormatAction = (fmt: ProductFormat) => {
    setSelectedFormatId(fmt.id);
    setActiveImage(fmt.image);
    if (fmt.available) {
      add250mlToCart();
    } else {
      setInterestFormat(fmt);
    }
  };

  const filteredRecipes =
    recipeFilter === "Toutes"
      ? RECIPES
      : RECIPES.filter((r) => r.category === recipeFilter);

  return (
    <div className="min-h-screen bg-brand-cream text-brand-smoke flex flex-col">
      {/* 1. Bandeau d'annonce défilant (contraste Or maïs sur Noir fumé : 8,7) */}
      <div className="bg-brand-smoke text-brand-gold overflow-hidden border-b border-brand-gold/20">
        <div className="animate-marquee py-2 text-xs font-semibold tracking-wider uppercase">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10">
              <span>{BRAND.descriptor}</span>
              <span aria-hidden="true">•</span>
              <span>Fabrication artisanale à Montréal</span>
              <span aria-hidden="true">•</span>
              <span>Pot 250 ml · 20 $</span>
              <span aria-hidden="true">•</span>
              <span>{BRAND.usageLine}</span>
              <span aria-hidden="true">•</span>
              <span>{BRAND.hashtag} : un pot à gagner chaque mois</span>
              <span aria-hidden="true">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. En-tête sticky épuré (Recette #3) */}
      <header className="sticky top-0 z-40 border-b border-brand-smoke/10 bg-brand-cream/95 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#accueil" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-chili rounded-md">
            <BrandMark tone="on-light" size="md" showHouse />
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-brand-smoke"
          >
            <a href="#boutique" className="hover:text-brand-chili transition-colors">
              Boutique
            </a>
            <a href="#usages" className="hover:text-brand-chili transition-colors">
              Usages
            </a>
            <a href="#histoire" className="hover:text-brand-chili transition-colors">
              Notre histoire
            </a>
            <a href="#recettes" className="hover:text-brand-chili transition-colors">
              Recettes
            </a>
            <a href="#faq" className="hover:text-brand-chili transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={BRAND.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted hover:text-brand-smoke transition-colors pr-2"
            >
              <Phone className="h-3.5 w-3.5 text-brand-lime" />
              {BRAND.phoneDisplay}
            </a>
            <button
              id="header-cart-btn"
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Ouvrir le panier (${totalCartCount} article)`}
              className="relative inline-flex items-center gap-2 rounded-full border border-brand-smoke/15 bg-brand-cream-card px-4 py-2 text-sm font-semibold text-brand-smoke shadow-card transition-all hover:border-brand-chili hover:text-brand-chili"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Panier</span>
              {totalCartCount > 0 && (
                <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brand-chili px-1 text-[11px] font-bold text-brand-cream">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="accueil" className="flex-1">
        {/* 3. Hero plein cadre sur fond crème */}
        <section className="texture-cream border-b border-brand-smoke/10">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-lime">
                {BRAND.descriptor}
              </p>

              <h1 className="font-display-tight text-4xl sm:text-5xl lg:text-[3.4rem] text-brand-smoke">
                {BRAND.signature}
                <span className="block font-accent text-3xl sm:text-4xl font-bold text-brand-chili mt-1">
                  doucement.
                </span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-brand-muted">
                Piment, citron, ail et vinaigre, préparés à Montréal selon une
                recette d'origine haïtienne. Une cuillère suffit pour retrouver
                la table du dimanche.
              </p>

              {/* Micro-réassurance immédiate (Recette #2) */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <HeatScale level={3} max={5} label={BRAND.promise} />
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button
                  id="hero-order-btn"
                  size="large"
                  onClick={add250mlToCart}
                  icon={<ShoppingBag className="h-4 w-4" />}
                >
                  Commander un pot — 20 $
                </Button>
                <a
                  href="#usages"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-brand-smoke underline decoration-brand-smoke/30 underline-offset-4 transition-colors hover:text-brand-chili hover:decoration-brand-chili"
                >
                  Voir les 3 usages
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <p className="text-xs text-brand-muted pt-1">
                {BRAND.creoleMeaning} · Cueillette ou livraison locale à Montréal
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="overflow-hidden rounded-2xl border border-brand-smoke/10 bg-brand-cream-card shadow-lift">
                  <img
                    src="/images/hero-jar.jpg"
                    alt="Pot ouvert de confit de piment haïtien Pam Pi Dou avec sa cuillère dorée et son sceau kraft"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2.5 text-right text-[11px] text-brand-muted italic">
                  Visuel de démonstration — à remplacer par la séance photo du vrai pot
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Bandeau de réassurance 4 piliers (Recette #2 — inspiré Fly By Jing & Heatonist) */}
        <section
          aria-label="Engagements produit"
          className="border-b border-brand-smoke/10 bg-brand-cream-card"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-7 sm:px-8 md:grid-cols-4">
            <div className="flex items-start gap-3">
              <Award className="h-5 w-5 shrink-0 text-brand-lime mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-brand-smoke">
                  Fabrication artisanale
                </h2>
                <p className="text-xs text-brand-muted mt-0.5">
                  Préparé en petits lots à Montréal
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Leaf className="h-5 w-5 shrink-0 text-brand-lime mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-brand-smoke">
                  4 repères simples
                </h2>
                <p className="text-xs text-brand-muted mt-0.5">
                  Piment, citron, ail et vinaigre
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 shrink-0 text-brand-lime mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-brand-smoke">
                  Sans colorant
                </h2>
                <p className="text-xs text-brand-muted mt-0.5">
                  Ni conservateur ajouté
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Snowflake className="h-5 w-5 shrink-0 text-brand-lime mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-brand-smoke">
                  Conservation claire
                </h2>
                <p className="text-xs text-brand-muted mt-0.5">
                  Au frigo après ouverture, cuillère sèche
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Bloc Boutique centré produit — Recette #3 (zéro friction) & #4 (collectionnable) */}
        <section id="boutique" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <Badge variant="lime" className="mb-3">
                  La Boutique
                </Badge>
                <h2 className="font-display text-3xl sm:text-4xl text-brand-smoke">
                  Un seul condiment, trois formats
                </h2>
              </div>
              <button
                id="compare-formats-btn"
                type="button"
                onClick={() => setCompareOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-brand-smoke/20 bg-brand-cream-card px-4 py-2 text-xs font-semibold text-brand-smoke hover:border-brand-chili hover:text-brand-chili transition-colors"
              >
                <Scale className="h-4 w-4" />
                Comparer les formats
              </button>
            </div>

            <div className="grid gap-10 lg:grid-cols-12 items-start">
              {/* Galerie produit */}
              <div className="lg:col-span-6 space-y-3">
                <div className="overflow-hidden rounded-2xl border border-brand-smoke/10 bg-brand-cream-card shadow-card">
                  <img
                    src={activeImage}
                    alt={selectedFormat.name}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {GALLERY_THUMBS.map((thumb) => {
                    const isActive = activeImage === thumb.src;
                    return (
                      <button
                        key={thumb.src}
                        type="button"
                        onClick={() => setActiveImage(thumb.src)}
                        className={twClassNames(
                          "overflow-hidden rounded-xl border-2 transition-all",
                          isActive
                            ? "border-brand-chili ring-2 ring-brand-chili/20"
                            : "border-transparent opacity-75 hover:opacity-100"
                        )}
                      >
                        <img
                          src={thumb.src}
                          alt={thumb.alt}
                          className="aspect-square w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Buy-box (inspirée Fly By Jing / Heatonist / Burlap & Barrel) */}
              <div className="lg:col-span-6 rounded-2xl border border-brand-smoke/10 bg-brand-cream-card p-6 sm:p-8 shadow-card space-y-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 text-brand-smoke">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-brand-gold text-brand-gold"
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-1.5 text-xs font-semibold text-brand-muted">
                        Goûté & adopté au kiosque
                      </span>
                    </div>
                    <HeatScale level={3} compact />
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-brand-smoke">
                    {selectedFormat.name}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {selectedFormat.description}
                  </p>
                </div>

                {/* Sélecteur de format (Recette #4) */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                    Choisissez votre format
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {PRODUCT_FORMATS.map((fmt) => {
                      const active = fmt.id === selectedFormatId;
                      return (
                        <button
                          key={fmt.id}
                          id={`format-btn-${fmt.id}`}
                          type="button"
                          onClick={() => {
                            setSelectedFormatId(fmt.id);
                            setActiveImage(fmt.image);
                          }}
                          className={twClassNames(
                            "rounded-xl border p-3 text-left transition-all",
                            active
                              ? "border-brand-chili bg-brand-cream ring-2 ring-brand-chili/15"
                              : "border-brand-smoke/15 bg-brand-cream-card hover:border-brand-smoke/40"
                          )}
                        >
                          <span className="block text-sm font-bold text-brand-smoke">
                            {fmt.volume}
                          </span>
                          <span
                            className={twClassNames(
                              "block text-xs font-semibold mt-0.5",
                              fmt.available ? "text-brand-chili" : "text-brand-muted"
                            )}
                          >
                            {fmt.priceLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Liste d'inclus */}
                <ul className="space-y-2 text-sm text-brand-smoke">
                  {selectedFormat.includes.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-brand-lime mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                {/* Option rappel mensuel (inspiration abonnement Heatonist/Burlap & Barrel) */}
                {selectedFormat.available && (
                  <button
                    type="button"
                    onClick={() => setMonthlyReminder((v) => !v)}
                    className={twClassNames(
                      "flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-xs transition-all",
                      monthlyReminder
                        ? "border-brand-lime bg-brand-lime-soft text-brand-smoke"
                        : "border-brand-smoke/15 bg-brand-cream/60 text-brand-muted hover:border-brand-smoke/30"
                    )}
                  >
                    <span className="inline-flex items-center gap-2 font-semibold">
                      <Repeat className="h-4 w-4 text-brand-lime" />
                      M'alerter pour un réassort mensuel (option future)
                    </span>
                    <span
                      className={twClassNames(
                        "flex h-5 w-5 items-center justify-center rounded-full border",
                        monthlyReminder
                          ? "border-brand-lime bg-brand-lime text-brand-cream"
                          : "border-brand-smoke/30"
                      )}
                    >
                      {monthlyReminder && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                )}

                {/* CTA principal */}
                <div className="space-y-2.5 pt-1">
                  <Button
                    id="pdp-primary-cta"
                    size="large"
                    className="w-full"
                    variant={selectedFormat.available ? "brand-primary" : "neutral-primary"}
                    onClick={() => handleSelectFormatAction(selectedFormat)}
                    icon={
                      selectedFormat.available ? (
                        <ShoppingBag className="h-4 w-4" />
                      ) : undefined
                    }
                  >
                    {selectedFormat.ctaLabel}
                  </Button>
                  <p className="text-center text-xs text-brand-muted">
                    {selectedFormat.available
                      ? "Tarif 20 $ affiché au kiosque (août 2026) · Cueillette ou livraison locale à Montréal"
                      : "Les prix définitifs de ce format seront confirmés avec La Maison de Yanoue."}
                  </p>
                </div>

                {/* Mini-accordéons de réassurance (Recette #2) */}
                <div className="border-t border-brand-smoke/10 pt-2">
                  <AccordionItem id="pdp-acc-conservation" trigger="Conservation & service">
                    À garder au réfrigérateur après ouverture. Utilisez toujours une
                    cuillère propre et sèche pour préserver les arômes du piment, du
                    citron et de l'ail.
                  </AccordionItem>
                  <AccordionItem id="pdp-acc-conformite" trigger="Ingrédients & transparence">
                    Condiment haïtien de fabrication artisanale (piment, citron, ail,
                    vinaigre), sans colorant ni conservateur. La liste complète des
                    ingrédients par poids, les allergènes et le tableau nutritionnel
                    seront affichés dès validation finale de l'étiquette.
                  </AccordionItem>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Section 3 Usages — Recette #1 (Projeter immédiatement l'usage) */}
        <section
          id="usages"
          className="border-y border-brand-smoke/10 bg-brand-cream-deep/45 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl mb-12 space-y-3">
              <Badge variant="chili">3 gestes simples</Badge>
              <h2 className="font-display text-3xl sm:text-4xl text-brand-smoke">
                {BRAND.usageLine}
              </h2>
              <p className="text-base text-brand-muted leading-relaxed">
                Pas besoin d'attendre une grande occasion : Pam Pi Dou remplace
                une sauce ordinaire, une marinade rapide ou une base de pikliz.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {USAGE_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-brand-smoke/10 bg-brand-cream-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={card.image}
                      alt={card.dish}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-brand-smoke/85 px-3 py-1 text-xs font-semibold text-brand-gold">
                      {card.time}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 space-y-2">
                    <h3 className="font-display text-xl text-brand-smoke">
                      {card.verb}
                    </h3>
                    <p className="text-sm font-semibold text-brand-chili">
                      {card.dish}
                    </p>
                    <p className="text-sm text-brand-muted leading-relaxed flex-1">
                      {card.tip}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Notre histoire — Noir fumé #14110F & Or maïs #E0A63A (contraste 8,7:1) */}
        <section id="histoire" className="texture-smoke text-brand-cream py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="overflow-hidden rounded-2xl border border-brand-gold/25 shadow-lift">
                <img
                  src="/images/histoire.jpg"
                  alt="Œufs bouillis, pikliz croquant, citron vert et pot de confit de piment sur une table en bois"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <Badge variant="gold-on-dark">Notre histoire</Badge>
              <h2 className="font-display text-3xl sm:text-4xl text-brand-gold leading-tight">
                Des marchandes ambulantes d'Haïti aux tables de Montréal
              </h2>
              <div className="space-y-4 text-base text-brand-muted-dark leading-relaxed">
                <p>
                  En Haïti, le souvenir commence souvent par le bruit d'un pot de
                  piment vinaigré qu'on ouvre : versé généreusement sur les œufs
                  bouillis, le lambi ou le poisson frit encore brûlant.
                </p>
                <p>
                  Pam Pi Dou — qui sonne en créole comme{" "}
                  <strong className="text-brand-gold">« pa m pi dou »</strong>{" "}
                  (<em>le mien est plus doux, meilleur</em>) — prolonge ce geste
                  généreux ici à Montréal, au sein de{" "}
                  <strong className="text-brand-cream">
                    La Maison de Yanoue
                  </strong>
                  .
                </p>
                <p>
                  Chaque pot réunit l'essentiel : du goût avant le feu, une
                  texture croquante et une présentation soignée prête à poser au
                  centre de la table ou à offrir.
                </p>
              </div>
              <div className="pt-2">
                <Button
                  variant="brand-gold"
                  onClick={add250mlToCart}
                  icon={<ShoppingBag className="h-4 w-4" />}
                >
                  Goûter Pam Pi Dou — 20 $
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Carnet de recettes filtrable (6 épisodes TikTok — Recette #1 + moteur Fly By Jing) */}
        <section id="recettes" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
              <div className="space-y-2.5 max-w-xl">
                <Badge variant="lime">6 idées express</Badge>
                <h2 className="font-display text-3xl sm:text-4xl text-brand-smoke">
                  Vu sur TikTok, prêt dans votre cuisine
                </h2>
                <p className="text-sm sm:text-base text-brand-muted">
                  Cliquez sur une recette pour ouvrir les ingrédients et les
                  étapes en 3 points.
                </p>
              </div>

              {/* Filtres pilules (inspiration Fly By Jing) */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les recettes">
                {(["Toutes", "Déguster", "Mariner", "Cuisiner"] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={recipeFilter === cat}
                      onClick={() => setRecipeFilter(cat)}
                      className={twClassNames(
                        "rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all",
                        recipeFilter === cat
                          ? "bg-brand-smoke text-brand-gold shadow-card"
                          : "border border-brand-smoke/15 bg-brand-cream-card text-brand-smoke hover:border-brand-chili hover:text-brand-chili"
                      )}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredRecipes.map((rec) => (
                <article
                  key={rec.id}
                  onClick={() => setActiveRecipe(rec)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-brand-smoke/10 bg-brand-cream-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={rec.image}
                      alt={rec.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3 flex gap-1.5">
                      <Badge variant="lime">{rec.category}</Badge>
                      {rec.badge && <Badge variant="chili">{rec.badge}</Badge>}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5 space-y-2">
                    <div className="flex items-center gap-3 text-xs text-brand-muted">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {rec.duration}
                      </span>
                      <span>·</span>
                      <span>{rec.spoons}</span>
                    </div>
                    <h3 className="font-display text-lg text-brand-smoke group-hover:text-brand-chili transition-colors">
                      {rec.title}
                    </h3>
                    <p className="text-sm text-brand-muted line-clamp-2 flex-1">
                      {rec.summary}
                    </p>
                    <span className="inline-flex items-center gap-1 pt-2 text-xs font-bold text-brand-chili">
                      Voir la recette
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Preuve sociale & #ChallengePamPiDou — Recette #5 */}
        <section className="border-y border-brand-smoke/10 bg-brand-cream-deep/40 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-14">
            <div>
              <div className="max-w-2xl mb-10 space-y-2">
                <Badge variant="kraft">Avis clients</Badge>
                <h2 className="font-display text-3xl sm:text-4xl text-brand-smoke">
                  Ce qu'on en dit après la première cuillère
                </h2>
                <p className="text-xs text-brand-muted">
                  Textes d'exemple illustrant la mise en page — à remplacer par
                  les avis authentiques avec accord écrit des clients.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {REVIEWS.map((rev) => (
                  <blockquote
                    key={rev.id}
                    className="flex flex-col justify-between rounded-2xl border border-brand-smoke/10 bg-brand-cream-card p-6 shadow-card"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-brand-gold text-brand-gold"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <p className="text-sm sm:text-base leading-relaxed text-brand-smoke">
                        « {rev.quote} »
                      </p>
                    </div>
                    <footer className="mt-5 pt-4 border-t border-brand-smoke/10 flex items-center justify-between gap-2 text-xs">
                      <div>
                        <strong className="text-brand-smoke block">
                          {rev.author}
                        </strong>
                        <span className="text-brand-muted">
                          {rev.neighborhood}
                        </span>
                      </div>
                      <Badge variant="lime">{rev.usage}</Badge>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            {/* Bloc communautaire #ChallengePamPiDou */}
            <div className="overflow-hidden rounded-2xl bg-brand-smoke text-brand-cream grid lg:grid-cols-12 items-center shadow-lift">
              <div className="lg:col-span-7 p-8 sm:p-10 space-y-4">
                <Badge variant="gold-on-dark">{BRAND.hashtag}</Badge>
                <h3 className="font-display text-2xl sm:text-3xl text-brand-gold">
                  Un pot à gagner chaque mois
                </h3>
                <p className="text-sm sm:text-base text-brand-muted-dark leading-relaxed max-w-xl">
                  Cuisinez votre plat favori avec une cuillère de Pam Pi Dou,
                  publiez votre vidéo ou photo sur TikTok ou Instagram avec{" "}
                  <strong className="text-brand-cream">{BRAND.hashtag}</strong>{" "}
                  et courez la chance de remporter un pot 250 ml.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    variant="brand-gold"
                    onClick={add250mlToCart}
                    icon={<ShoppingBag className="h-4 w-4" />}
                  >
                    Commander mon pot
                  </Button>
                  <a
                    href="#kiosque"
                    className="inline-flex items-center gap-2 rounded-full border border-brand-gold/40 px-5 py-2.5 text-sm font-semibold text-brand-cream hover:bg-brand-gold/10 transition-colors"
                  >
                    <Camera className="h-4 w-4 text-brand-gold" />
                    Voir le prochain kiosque
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5 h-full">
                <img
                  src="/images/gift-set.jpg"
                  alt="Coffret Pam Pi Dou avec sac La Maison de Yanoue et cuillère dorée"
                  className="h-full min-h-[240px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 10. FAQ (Recette #2) + Prochain kiosque & Infolettre */}
        <section id="faq" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-12 lg:grid-cols-12">
            {/* FAQ 6 questions */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <Badge variant="smoke" className="mb-3">
                  Questions fréquentes
                </Badge>
                <h2 className="font-display text-3xl sm:text-4xl text-brand-smoke">
                  Tout savoir avant de commander
                </h2>
              </div>
              <div className="rounded-2xl border border-brand-smoke/10 bg-brand-cream-card px-6 shadow-card">
                {FAQ_ITEMS.map((item, idx) => (
                  <AccordionItem
                    key={item.id}
                    id={item.id}
                    trigger={item.question}
                    defaultOpen={idx === 0}
                  >
                    {item.answer}
                  </AccordionItem>
                ))}
              </div>
            </div>

            {/* Prochain kiosque + Infolettre */}
            <div id="kiosque" className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-brand-smoke/10 bg-brand-cream-card p-6 sm:p-7 shadow-card space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-lime-soft text-brand-lime">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl text-brand-smoke">
                  Où nous trouver à Montréal
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Retrouvez nos dégustations gratuites au kiosque (dates et
                  adresses exactes confirmées chaque mois) ou commandez en ligne
                  pour cueillette ou livraison locale.
                </p>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-smoke/20 bg-brand-cream px-4 py-2.5 text-sm font-bold text-brand-smoke hover:border-brand-chili hover:text-brand-chili transition-colors"
                >
                  <Phone className="h-4 w-4 text-brand-chili" />
                  {BRAND.phoneDisplay}
                </a>
              </div>

              <div className="rounded-2xl border border-brand-smoke/10 bg-brand-cream-deep/70 p-6 sm:p-7 space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-smoke text-brand-gold">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl text-brand-smoke">
                  Ne manquez pas le prochain kiosque
                </h3>
                <p className="text-sm text-brand-muted">
                  Recevez nos dates de dégustation, le lancement du 750 ml et
                  nos nouvelles recettes (pas de pourriel).
                </p>
                {newsletterSent ? (
                  <div className="flex items-center gap-2 rounded-xl bg-brand-lime-soft px-4 py-3 text-sm font-semibold text-brand-lime">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    Inscription enregistrée (démo) !
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (newsletterEmail.trim()) setNewsletterSent(true);
                    }}
                    className="flex flex-col gap-2.5 sm:flex-row"
                  >
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="votre@courriel.ca"
                      className="flex-1 rounded-full border border-brand-smoke/20 bg-brand-cream-card px-4 py-2.5 text-sm text-brand-smoke placeholder:text-brand-muted/70 focus:border-brand-chili focus:outline-none focus:ring-2 focus:ring-brand-chili/20"
                    />
                    <Button type="submit" size="medium">
                      S'inscrire
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Pied de page — Noir fumé #14110F & Or maïs #E0A63A */}
      <footer className="bg-brand-smoke text-brand-muted-dark border-t border-brand-gold/15">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <BrandMark tone="on-dark" size="lg" showHouse />
            <p className="max-w-sm text-sm leading-relaxed">
              {BRAND.descriptor}. Préparé artisanalement à {BRAND.city}.
            </p>
          </div>
          <div className="space-y-3 text-sm">
            <h4 className="font-bold uppercase tracking-wider text-xs text-brand-gold">
              Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#boutique" className="hover:text-brand-cream transition-colors">
                  Boutique
                </a>
              </li>
              <li>
                <a href="#usages" className="hover:text-brand-cream transition-colors">
                  Usages
                </a>
              </li>
              <li>
                <a href="#histoire" className="hover:text-brand-cream transition-colors">
                  Notre histoire
                </a>
              </li>
              <li>
                <a href="#recettes" className="hover:text-brand-cream transition-colors">
                  Recettes
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-brand-cream transition-colors">
                  FAQ & Contact
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-3 text-sm">
            <h4 className="font-bold uppercase tracking-wider text-xs text-brand-gold">
              Commander
            </h4>
            <p>{BRAND.city}</p>
            <a
              href={BRAND.phoneHref}
              className="block font-semibold text-brand-cream hover:text-brand-gold transition-colors"
            >
              {BRAND.phoneDisplay}
            </a>
            <p className="text-xs text-brand-muted-dark/75 pt-2">
              Mentions légales, conditions de vente, confidentialité (Loi 25) et
              règlement du concours à finaliser avant la mise en ligne.
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 pb-24 text-center text-xs text-brand-muted-dark/70 px-5">
          © 2026 Pam Pi Dou · La Maison de Yanoue — Prototype de site e-commerce
          construit avec une architecture Subframe (React + Tailwind).
        </div>
      </footer>

      {/* 12. Barre d'ajout panier sticky (Recette #3 — surtout mobile) */}
      <div
        className={twClassNames(
          "fixed bottom-0 left-0 right-0 z-30 border-t border-brand-smoke/15 bg-brand-cream/95 px-4 py-3 shadow-lift backdrop-blur-md transition-transform duration-300",
          showStickyBar ? "translate-y-0" : "translate-y-full"
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-display text-sm sm:text-base text-brand-smoke">
              Pot Signature Pam Pi Dou — 250 ml
            </p>
            <p className="text-xs text-brand-muted">
              20 $ · {BRAND.promise}
            </p>
          </div>
          <Button
            id="sticky-order-btn"
            size="small"
            onClick={add250mlToCart}
            icon={<ShoppingBag className="h-4 w-4" />}
          >
            Commander — 20 $
          </Button>
        </div>
      </div>

      {/* Overlays / Modales */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={updateCartQty}
        onAdd250ml={add250mlToCart}
        onClear={() => setCartItems([])}
      />
      <RecipeModal
        recipe={activeRecipe}
        onClose={() => setActiveRecipe(null)}
        onOrderClick={add250mlToCart}
      />
      <FormatCompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        onSelectFormat={handleSelectFormatAction}
      />
      <InterestModal
        format={interestFormat}
        onClose={() => setInterestFormat(null)}
      />
    </div>
  );
}

export default App;

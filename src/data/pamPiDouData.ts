export type FormatId = "250ml" | "750ml" | "coffret";

export interface ProductFormat {
  id: FormatId;
  name: string;
  subtitle: string;
  volume: string;
  price: number | null;
  priceLabel: string;
  badge?: string;
  available: boolean;
  ctaLabel: string;
  image: string;
  servings: string;
  idealFor: string;
  includes: string[];
  description: string;
}

export interface UsageCard {
  id: "deguster" | "mariner" | "cuisiner";
  verb: string;
  tagline: string;
  dish: string;
  time: string;
  image: string;
  tip: string;
}

export interface RecipeItem {
  id: string;
  title: string;
  category: "Déguster" | "Mariner" | "Cuisiner";
  duration: string;
  spoons: string;
  badge?: string;
  image: string;
  summary: string;
  ingredients: string[];
  steps: string[];
}

export interface ReviewItem {
  id: string;
  author: string;
  neighborhood: string;
  rating: number;
  usage: string;
  quote: string;
  consentNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND = {
  name: "Pam Pi Dou",
  house: "par La Maison de Yanoue",
  creoleMeaning: "« pa m pi dou » — le mien est plus doux, meilleur",
  descriptor: "Condiment haïtien au piment, citron, ail et vinaigre",
  signature: "Le goût qui réveille vos souvenirs",
  promise: "Du goût avant le feu.",
  usageLine: "À déguster. À mariner. À cuisiner.",
  city: "Montréal, Québec",
  phoneDisplay: "514-793-2824",
  phoneHref: "tel:+15147932824",
  hashtag: "#ChallengePamPiDou",
  freeDeliveryThreshold: 60,
  goldenSpoonGiftThreshold: 40,
};

export const PRODUCT_FORMATS: ProductFormat[] = [
  {
    id: "250ml",
    name: "Pot Signature 250 ml",
    subtitle: "Le format du kiosque",
    volume: "250 ml",
    price: 20,
    priceLabel: "20 $",
    badge: "Le plus choisi",
    available: true,
    ctaLabel: "Ajouter au panier — 20 $",
    image: "/images/hero-jar.jpg",
    servings: "Env. 25 à 30 cuillères",
    idealFor: "Découverte, table quotidienne, base rapide de pikliz",
    includes: [
      "Pot de verre étiqueté noir fumé & or maïs",
      "Sceau kraft scellé à la main",
      "Prêt à déguster, mariner ou cuisiner",
    ],
    description:
      "Le pot artisanal préparé à Montréal selon la tradition du piment vinaigré haïtien. Piment, citron, ail et vinaigre équilibrés pour réveiller chaque bouchée sans écraser le plat.",
  },
  {
    id: "750ml",
    name: "Format Familial 750 ml",
    subtitle: "Pour les grandes tables",
    volume: "750 ml",
    price: null,
    priceLabel: "Prix à confirmer",
    badge: "Sur demande",
    available: false,
    ctaLabel: "Demander le prix 750 ml",
    image: "/images/histoire.jpg",
    servings: "Env. 75 à 90 cuillères (×3)",
    idealFor: "Familles, BBQ d'été, soupers haïtiens du dimanche",
    includes: [
      "Grand pot de verre 750 ml",
      "Idéal pour marinades généreuses & pikliz maison",
      "Tarif confirmé directement avec La Maison de Yanoue",
    ],
    description:
      "Le grand format pensé pour celles et ceux qui mettent une cuillère sur tout : œufs bouillis, grillades, poissons frits et marinades de fin de semaine.",
  },
  {
    id: "coffret",
    name: "Coffret Cadeau Yanoue",
    subtitle: "Édition à offrir",
    volume: "250 ml + accessoires",
    price: null,
    priceLabel: "À l'étude",
    badge: "Liste prioritaire",
    available: false,
    ctaLabel: "M'avertir au lancement",
    image: "/images/gift-set.jpg",
    servings: "1 pot 250 ml + cuillère gravée",
    idealFor: "Cadeau gourmand haïtien, hôtes, fêtes",
    includes: [
      "Pot Signature Pam Pi Dou 250 ml avec sceau kraft",
      "Sac papier La Maison de Yanoue & ruban doré",
      "Cuillère dorée gravée (service propre et sec)",
    ],
    description:
      "La présentation signature déjà remarquée au kiosque, pensée pour offrir un vrai morceau de Montréal et d'Haïti sans rien emballer.",
  },
];

export const USAGE_CARDS: UsageCard[] = [
  {
    id: "deguster",
    verb: "À déguster",
    tagline: "Une cuillère suffit à table",
    dish: "Steak grillé & citron vert",
    time: "10 sec",
    image: "/images/steak.jpg",
    tip: "Déposez sur un steak tranché, des œufs bouillis, un burger créole ou une tartine à l'avocat.",
  },
  {
    id: "mariner",
    verb: "À mariner",
    tagline: "Des arômes nets avant la cuisson",
    dish: "Crevettes à l'ail & au piment",
    time: "15 min",
    image: "/images/crevettes.jpg",
    tip: "Mélangez 2 cuillères avec un filet de citron vert avant de saisir vos crevettes ou votre poulet.",
  },
  {
    id: "cuisiner",
    verb: "À cuisiner",
    tagline: "Base rapide pour pikliz & poissons",
    dish: "Poisson frit croustillant",
    time: "5 min",
    image: "/images/poisson.jpg",
    tip: "Versez sur du chou et des carottes râpés pour un pikliz express, ou accompagnez un poisson frit.",
  },
];

export const RECIPES: RecipeItem[] = [
  {
    id: "steak-grille",
    title: "Steak grillé au Pam Pi Dou",
    category: "Déguster",
    duration: "15 min",
    spoons: "1 à 2 c. à café",
    badge: "Top TikTok",
    image: "/images/steak.jpg",
    summary:
      "Une des recettes les plus vues : la fraîcheur vinaigrée et citronnée tranche le côté grillé du bœuf.",
    ingredients: [
      "1 entrecôte ou bavette grillée à point",
      "1 à 2 c. à café de confit Pam Pi Dou",
      "1 quartier de citron vert",
      "Oignons verts grillés et fleur de sel",
    ],
    steps: [
      "Laissez reposer la viande 5 minutes après la cuisson sur le gril ou dans une poêle bien chaude.",
      "Tranchez dans le sens contraire des fibres sur une assiette tiède.",
      "Déposez le confit Pam Pi Dou directement sur la viande avec un trait de citron vert frais.",
    ],
  },
  {
    id: "poisson-frit",
    title: "Poisson frit croustillant & citron",
    category: "Cuisiner",
    duration: "25 min",
    spoons: "2 c. à café",
    badge: "Classique haïtien",
    image: "/images/poisson.jpg",
    summary:
      "Un clin d'œil direct aux marchandes ambulantes : croustillant doré, oignon rouge et confit acidulé.",
    ingredients: [
      "1 vivaneau ou poisson entier incisé",
      "2 c. à café de Pam Pi Dou (en accompagnement)",
      "½ oignon rouge émincé finement",
      "Quartiers de citron vert et persil frais",
    ],
    steps: [
      "Assaisonnez et faites dorer le poisson jusqu'à ce que la peau soit bien croustillante.",
      "Parsemez d'oignon rouge émincé et de quartiers de citron vert.",
      "Servez Pam Pi Dou dans un petit bol à côté pour doser la chaleur à votre goût.",
    ],
  },
  {
    id: "crevettes-poelees",
    title: "Crevettes sautées ail & citron",
    category: "Mariner",
    duration: "12 min",
    spoons: "1 c. à soupe",
    image: "/images/crevettes.jpg",
    summary:
      "Marinade éclair en 10 minutes pour des crevettes juteuses et parfumées dans une poêle en fonte.",
    ingredients: [
      "300 g de crevettes décortiquées",
      "1 c. à soupe de confit Pam Pi Dou",
      "Le jus d'½ citron vert",
      "Persil plat ciselé",
    ],
    steps: [
      "Enrobez les crevettes de Pam Pi Dou et de citron vert, laissez mariner 10 minutes.",
      "Saisissez 2 minutes de chaque côté dans une poêle en fonte bien chaude.",
      "Parsemez de persil frais et servez aussitôt avec du riz ou du pain grillé.",
    ],
  },
  {
    id: "pikliz-express",
    title: "Pikliz express en 5 minutes",
    category: "Cuisiner",
    duration: "5 min",
    spoons: "2 c. à soupe",
    badge: "Malin",
    image: "/images/histoire.jpg",
    summary:
      "Transformez votre pot en base rapide de pikliz croquant pour dépanner un souper improvisé.",
    ingredients: [
      "2 tasses de chou blanc râpé finement",
      "½ tasse de carottes juliennes",
      "½ oignon rouge émincé",
      "2 c. à soupe de Pam Pi Dou + un filet de vinaigre blanc",
    ],
    steps: [
      "Mélangez le chou, les carottes et l'oignon dans un bol en verre propre.",
      "Incorporez Pam Pi Dou et un trait de vinaigre selon l'acidité souhaitée.",
      "Laissez reposer 15 minutes au frais avant de servir.",
    ],
  },
  {
    id: "burger-creole",
    title: "Burger créole du vendredi",
    category: "Déguster",
    duration: "18 min",
    spoons: "1 c. à café",
    image: "/images/steak.jpg",
    summary:
      "La version relevée du burger de fin de semaine, sans sauce lourde ni sucre ajouté.",
    ingredients: [
      "2 galettes de bœuf ou poulet grillé",
      "2 pains briochés toastés",
      "2 c. à café de confit Pam Pi Dou",
      "Salade croquante et tranches d'avocat",
    ],
    steps: [
      "Faites griller les galettes et toastez légèrement les pains.",
      "Étalez Pam Pi Dou sur la base du pain ou directement sur la galette chaude.",
      "Ajoutez avocat et laitue pour un contraste frais-relevé immédiat.",
    ],
  },
  {
    id: "tartine-avocat",
    title: "Tartine avocat & œuf bouilli",
    category: "Déguster",
    duration: "8 min",
    spoons: "½ c. à café",
    image: "/images/histoire.jpg",
    summary:
      "Le goût des œufs bouillis des marchandes ambulantes, revisité sur une tartine du matin.",
    ingredients: [
      "2 tranches de pain au levain grillées",
      "1 avocat mûr écrasé avec un trait de citron",
      "2 œufs bouillis coupés en deux",
      "½ c. à café de Pam Pi Dou par tartine",
    ],
    steps: [
      "Tartinez l'avocat écrasé sur le pain encore tiède.",
      "Disposez les moitiés d'œufs bouillis.",
      "Terminez avec une demi-cuillère de Pam Pi Dou — juste assez pour réveiller le matin.",
    ],
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Nadège M.",
    neighborhood: "Montréal-Nord",
    rating: 5,
    usage: "Sur le poisson frit",
    quote:
      "Dès l'ouverture du pot, j'ai reconnu le parfum du piment vinaigré d'Haïti. Une petite cuillère suffit pour ramener les souvenirs du dimanche.",
    consentNote: "Exemple de mise en page — accord client requis avant publication",
  },
  {
    id: "rev-2",
    author: "Marc-André L.",
    neighborhood: "Rosemont",
    rating: 5,
    usage: "En marinade sur le steak",
    quote:
      "Goûté au kiosque par curiosité, reparti avec mon pot. On sent d'abord l'ail et le citron, puis la chaleur arrive doucement sans tout brûler.",
    consentNote: "Exemple de mise en page — accord client requis avant publication",
  },
  {
    id: "rev-3",
    author: "Stéphanie B.",
    neighborhood: "Laval",
    rating: 5,
    usage: "Cadeau pour une hôtesse",
    quote:
      "Le sac noir et kraft avec la cuillère dorée fait tout de suite un beau cadeau. Mes amis m'ont demandé où commander le jour même.",
    consentNote: "Exemple de mise en page — accord client requis avant publication",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-piquant",
    question: "Est-ce que Pam Pi Dou est très piquant ?",
    answer:
      "Notre promesse est simple : du goût avant le feu. On y retrouve d'abord le citron, l'ail et le vinaigre, suivis d'une chaleur franche mais maîtrisable. Une demi-cuillère relève délicatement ; une cuillère entière réveille franchement le plat.",
  },
  {
    id: "faq-conservation",
    question: "Comment conserver le pot après ouverture ?",
    answer:
      "Conservez toujours votre pot Pam Pi Dou au réfrigérateur après ouverture et utilisez systématiquement une cuillère propre et sèche pour préserver toute sa fraîcheur.",
  },
  {
    id: "faq-ingredients",
    question: "Quels sont les ingrédients et les allergènes ?",
    answer:
      "Pam Pi Dou est un condiment haïtien au piment, citron, ail et vinaigre, de fabrication artisanale sans colorant ni conservateur ajouté. La liste complète des ingrédients par ordre de poids, les allergènes et le tableau nutritionnel sont en cours de validation finale pour l'étiquette conforme.",
  },
  {
    id: "faq-livraison",
    question: "Comment fonctionnent la cueillette et la livraison à Montréal ?",
    answer:
      "Au lancement, vous choisissez entre la cueillette locale à Montréal (gratuite) ou la livraison locale (zone et frais confirmés par La Maison de Yanoue lors de la validation). Vous pouvez aussi commander ou poser une question directement au 514-793-2824.",
  },
  {
    id: "faq-750",
    question: "Quel est le prix du pot de 750 ml et du coffret cadeau ?",
    answer:
      "Le pot de 250 ml est affiché à 20 $ (tarif relevé au kiosque d'août 2026). Le prix du format familial 750 ml et du coffret cadeau avec cuillère dorée est en cours de finalisation — laissez-nous vos coordonnées via le formulaire sur la fiche produit pour recevoir le tarif en priorité.",
  },
  {
    id: "faq-challenge",
    question: "Comment participer au #ChallengePamPiDou ?",
    answer:
      "Partagez votre plat préparé avec Pam Pi Dou sur TikTok ou Instagram en utilisant le mot-clic #ChallengePamPiDou : un pot est à gagner chaque mois. Le règlement complet du concours sera publié au lancement officiel.",
  },
];

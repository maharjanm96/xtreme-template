export interface ProductFlavour {
  id: "classic" | "strawberry" | "lime";
  title: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  ingredients: string;
  notes: string[];
  cardImage: string;
  accentBg: string;
  accentColor: string;
  textColor: string;
  tastePill: string;
}

export const PRODUCT_FLAVOURS: ProductFlavour[] = [
  {
    id: "classic",
    title: "Classic Volt",
    name: "CLASSIC",
    category: "Original Blend",
    subtitle: "The Signature Cold Surge",
    description:
      "A glacial crisp rush with citric sparks, natural caffeine, and balanced taurine. Smooth, light, and endlessly refreshing.",
    ingredients:
      "Green Coffee Bean, Taurine, Glacial Spring Water, Vitamin B Complex.",
    notes: ["Glacial Crisp", "Citric Spark", "Zero Sugar"],
    cardImage: "/images/card_classic.jpg",
    accentBg: "#f0f5ff",
    accentColor: "#0066ff",
    textColor: "#0052cc",
    tastePill: "Crisp & Clean",
  },
  {
    id: "strawberry",
    title: "Wild Strawberry",
    name: "STRAWBERRY",
    category: "Artisanal Blend",
    subtitle: "Sun-Ripened Berry Rush",
    description:
      "Infused with real wild berry essence and sparkling botanicals. A delicate natural sweetness with an invigorating bubbly finish.",
    ingredients:
      "Wild Strawberry Extract, Green Coffee, L-Theanine, Organic Botanicals.",
    notes: ["Wild Strawberry", "Ruby Fizz", "Natural Aroma"],
    cardImage: "/images/card_strawberry.jpg",
    accentBg: "#fff0f5",
    accentColor: "#ff2d78",
    textColor: "#d81b60",
    tastePill: "Sweet & Vibrant",
  },
  {
    id: "lime",
    title: "Atomic Lime",
    name: "LIME",
    category: "Citrus Blend",
    subtitle: "Hyper-Chilled Key Lime",
    description:
      "Crisp, tart, mouth-watering lime zest paired with an ice-cold mineral spark. Formulated to revive the body and awaken the mind.",
    ingredients:
      "Key Lime Zest, Cold Lemon-Lime, Taurine, Himalayan Rock Salts.",
    notes: ["Key Lime Zest", "Green Apple", "Tart Spark"],
    cardImage: "/images/card_lime.jpg",
    accentBg: "#f5f9e8",
    accentColor: "#7ea300",
    textColor: "#4e6300",
    tastePill: "Tart & Uplifting",
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "Every sip feels incredibly fresh, light, and perfect for sunny afternoons with friends.",
    name: "Emma Rodriguez",
    role: "Graphic Designer",
    rating: 5,
  },
  {
    id: "2",
    quote:
      "Bright flavors, crisp bubbles, and zero crash. Exactly what refreshing should taste like.",
    name: "Daniel Kim",
    role: "Content Creator",
    rating: 5,
  },
  {
    id: "3",
    quote:
      "Fresh ingredients and clean energy that instantly make every moment feel sharper and brighter.",
    name: "Ethan Walker",
    role: "Photographer",
    rating: 5,
  },
];

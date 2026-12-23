export const SITE_URL = "https://lunchboxbudget.com";
export const SITE_NAME = "LunchboxBudget.com";
export const OWNER_NAME = "CARLOS EDEN LINGAN BORJA";
export const OWNER_LOCATION = "Lima, Peru";
export const OWNER_EMAIL = "info@charlielingan.com";

export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/lunchboxbudget-chat";
export const OPEN_CHAT_EVENT = "lbb:open-chat";

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  emoji: string;
  accent: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "bento-boxes",
    name: "Bento Boxes & Divided Containers",
    shortName: "Bento Boxes",
    description:
      "Leakproof bento boxes, stainless steel compartments, and portion-controlled lunch containers tested for school backpacks.",
    emoji: "🍱",
    accent: "#15803d",
  },
  {
    slug: "insulated-lunch-bags",
    name: "Insulated Lunch Bags & Coolers",
    shortName: "Lunch Bags",
    description:
      "Durable, wipe-clean insulated lunch totes and double-deck coolers sized to fit standard bento boxes and upright thermoses.",
    emoji: "🎒",
    accent: "#0369a1",
  },
  {
    slug: "food-thermoses",
    name: "Food Thermoses & Hot Lunch Jars",
    shortName: "Food Thermoses",
    description:
      "Vacuum-insulated stainless steel food jars, preheating techniques, and hot school lunch ideas that stay above 140°F.",
    emoji: "🍲",
    accent: "#b45309",
  },
  {
    slug: "snack-containers-ice-packs",
    name: "Snack Containers, Dip Cups & Ice Packs",
    shortName: "Snacks & Ice Packs",
    description:
      "Silicone-sealed dip cups, reusable snack bags, and slim freezer packs that keep dairy and deli meat safely chilled.",
    emoji: "🧊",
    accent: "#0284c7",
  },
  {
    slug: "kids-water-bottles",
    name: "Kids Water Bottles & Drinkware",
    shortName: "Water Bottles",
    description:
      "Spill-proof insulated stainless steel water bottles, straw lids, and replacement gaskets built for daily school drops.",
    emoji: "💧",
    accent: "#0e7490",
  },
  {
    slug: "school-lunch-economics",
    name: "Packed vs. School Lunch Economics",
    shortName: "Cost Comparisons",
    description:
      "Real US school district lunch prices, free lunch vs. home-packed trade-offs, and annual household budget math.",
    emoji: "📊",
    accent: "#166534",
  },
  {
    slug: "budget-lunch-menus",
    name: "Budget Weekly Menus & Ingredient Math",
    shortName: "Budget Menus",
    description:
      "Under-$2.00 homemade lunch menus, bulk grocery breakdowns, and per-serving cost tables for busy US families.",
    emoji: "🥪",
    accent: "#ca8a04",
  },
  {
    slug: "age-dietary-lunches",
    name: "Age-Specific & Dietary Budget Lunches",
    shortName: "Age & Dietary",
    description:
      "Tailored portions and allergy-friendly lunch plans from kindergarteners to high school athletes, including nut-free and gluten-free.",
    emoji: "🧒",
    accent: "#7c3aed",
  },
  {
    slug: "meal-prep-tools",
    name: "Meal Prep Tools & Packing Gear",
    shortName: "Meal Prep Gear",
    description:
      "Silicone muffin cups, sandwich sealers, food picks, and freezer-batching organizers that cut morning prep time in half.",
    emoji: "🔪",
    accent: "#be123c",
  },
  {
    slug: "food-safety-cleaning",
    name: "Food Safety, Cleaning & Durability",
    shortName: "Safety & Care",
    description:
      "USDA safe temperature guidelines, mold-free gasket cleaning, dishwasher-safe plastics, and extending lunchbox lifespan.",
    emoji: "🧼",
    accent: "#0f766e",
  },
];

export function getClusterMeta(slug: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.slug === slug);
}

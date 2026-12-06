export const AMAZON_TAG_US = "lunchboxbudget-20";
export const AMAZON_TAG_ES = "lunchboxbudget-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: "bento" | "bag" | "thermos" | "snack" | "bottle" | "prep";
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  priceRange?: string;
}

export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(
  query: string,
  region: AmazonStoreRegion
): string {
  const q = encodeURIComponent(query);
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const AMAZON_CATALOG: Record<string, AmazonProductRecommendation> = {
  BENTO_KIDS_5COMP: {
    id: "bento-kids-5comp",
    badge: "Best Overall Bento",
    title: "Bentgo Kids 5-Compartment Leakproof Bento Box",
    subtitle:
      "Portion-sized compartments with a silicone-sealed lid and drop-proof rubberized edges built for daily elementary school backpacks.",
    features: [
      "Individually sealed wells prevent wet fruit or yogurt from leaking into crackers",
      "Removable dishwasher-safe inner tray (top rack) for fast weeknight cleanup",
      "Kid-friendly dual latches designed for ages 3–10",
    ],
    categoryType: "bento",
    queryUS: "Bentgo Kids 5 compartment leakproof bento box",
    queryES: "Bentgo Kids fiambrera bento 5 compartimentos",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$24–$29",
  },
  BENTO_STAINLESS_STEEL: {
    id: "bento-stainless-steel",
    badge: "Best Plastic-Free",
    title: "Stainless Steel 3-Compartment Metal Bento Box (304 Food-Grade)",
    subtitle:
      "Zero-plastic, stain-proof 18/8 stainless steel lunch container with silicone sealing ring that lasts multiple school years.",
    features: [
      "304 food-grade stainless steel never absorbs tomato sauce odors or stains",
      "Silicone-lined locking lid handles dips, hummus, and cut berries",
      "Heavy-duty construction outlasts multiple plastic boxes to lower 3-year cost",
    ],
    categoryType: "bento",
    queryUS: "stainless steel bento lunch box 3 compartment leakproof kids",
    queryES: "fiambrera acero inoxidable compartimentos hermetica",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$26–$38",
  },
  BENTO_ADULT_TEEN: {
    id: "bento-adult-teen",
    badge: "Best for Middle & High School",
    title: "Large 40 oz Stackable Bento Box for Teens & Big Appetites",
    subtitle:
      "Generous capacity for full sandwiches, pasta salads, and high-protein sides without needing multiple loose containers.",
    features: [
      "1200 ml / 40 oz volume fits teen and athlete-sized portions",
      "Microwave-safe and freezer-safe inner base with built-in utensil slot",
      "Saves $3–$5/day compared to high school a-la-carte cafeteria combos",
    ],
    categoryType: "bento",
    queryUS: "large bento lunch box 40 oz teens adults leakproof",
    queryES: "fiambrera bento grande 1200ml hermetica",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$16–$24",
  },
  LUNCH_BAG_INSULATED_DUAL: {
    id: "lunch-bag-insulated-dual",
    badge: "Best Insulated Bag",
    title: "Double-Deck Insulated School Lunch Bag (Leakproof PEVA Lining)",
    subtitle:
      "Roomy dual-compartment tote that keeps bento boxes flat on the bottom and snacks or a thermos upright on top.",
    features: [
      "Thick closed-cell foam + heat-welded PEVA liner wipes clean in seconds",
      "Exterior side mesh pocket holds a 16 oz water bottle securely",
      "Detachable shoulder strap and padded grab handle for bus riders",
    ],
    categoryType: "bag",
    queryUS: "double deck insulated school lunch bag leakproof kids",
    queryES: "bolsa termica porta alimentos doble compartimento",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$18–$26",
  },
  LUNCH_BAG_FREEZABLE: {
    id: "lunch-bag-freezable",
    badge: "Best No-Ice-Pack Tote",
    title: "PackIt Freezable Lunch Bag with Built-In Gel Walls",
    subtitle:
      "The entire bag folds flat into the freezer overnight, surrounding sandwiches and dairy with 360° cold retention.",
    features: [
      "Eliminates forgotten or lost loose ice packs",
      "Keeps perishable turkey, cheese, and yogurt chilled up to 6+ hours",
      "Zip-top closure locks in cold air inside warm classrooms",
    ],
    categoryType: "bag",
    queryUS: "PackIt freezable lunch bag kids school",
    queryES: "bolsa almuerzo congelable PackIt",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$22–$28",
  },
  THERMOS_FUNTAINER_12OZ: {
    id: "thermos-funtainer-12oz",
    badge: "Best Hot Food Jar",
    title: "THERMOS FUNTAINER 12 oz Vacuum-Insulated Food Jar",
    subtitle:
      "The gold standard for packing hot mac & cheese, soup, meatballs, and leftovers safely above 140°F until noon.",
    features: [
      "Double-wall stainless steel vacuum insulation keeps food hot for 5 hours",
      "Wide mouth for easy filling, eating with a spoon, and scrubbing clean",
      "Includes folding stainless steel spoon tucked inside the lid",
    ],
    categoryType: "thermos",
    queryUS: "Thermos Funtainer 12 oz stainless steel food jar",
    queryES: "Thermos Funtainer termo comida 355ml",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$19–$25",
  },
  THERMOS_OMIEBOX_COMBO: {
    id: "thermos-omiebox-combo",
    badge: "Best Hot + Cold Combo",
    title: "Insulated Bento Box with Removable Vacuum Food Thermos",
    subtitle:
      "Pack hot pasta or soup right alongside cold fruit and veggies in one single leakproof tray.",
    features: [
      "Built-in insulated thermos insert keeps entrees hot while side wells stay cool",
      "Reduces morning packing to one container instead of separate jars",
      "Silicone gaskets are replaceable so the box lasts years",
    ],
    categoryType: "thermos",
    queryUS: "OmieBox bento box with thermos kids",
    queryES: "fiambrera bento con termo integrado OmieBox",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$42–$49",
  },
  ICE_PACKS_SLIM_4PACK: {
    id: "ice-packs-slim-4pack",
    badge: "Food Safety Essential",
    title: "Ultra-Slim Reusable Lunchbox Ice Packs (Set of 4, BPA-Free)",
    subtitle:
      "Wafer-thin freezer packs that slide cleanly beneath bento boxes without stealing food volume.",
    features: [
      "0.5-inch slim profile fits tight lunch bags and zipper sleeves",
      "Fast-freezing non-toxic gel stays cold through afternoon lunch periods",
      "Set of 4 lets you keep two frozen while two are in backpacks",
    ],
    categoryType: "snack",
    queryUS: "ultra slim reusable lunch box ice packs 4 pack",
    queryES: "placas hielo finas fiambrera pack 4",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$9–$13",
  },
  SNACK_DIP_CONTAINERS: {
    id: "snack-dip-containers",
    badge: "Best Leakproof Cups",
    title: "Stainless Steel & Silicone 2.5 oz Leakproof Dip & Snack Cups (Set of 6)",
    subtitle:
      "Perfect for ranch, hummus, salsa, berries, and trail mix—replaces hundreds of disposable plastic baggies each year.",
    features: [
      "Soft push-on silicone lids are easy for preschool and kindergarten hands",
      "Color-coded lids help organize multiple kids' lunches at a glance",
      "Saves $40–$65/year on single-use snack bags and foil",
    ],
    categoryType: "snack",
    queryUS: "stainless steel silicone condiment containers 2.5 oz kids lunch",
    queryES: "recipientes salsas acero inoxidable tapa silicona pack",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$13–$18",
  },
  WATER_BOTTLE_KIDS_14OZ: {
    id: "water-bottle-kids-14oz",
    badge: "Best Spill-Proof Bottle",
    title: "14 oz Insulated Stainless Steel Kids Water Bottle with Straw Lid",
    subtitle:
      "Keeps water ice-cold for 12+ hours with a leak-resistant flip straw and protective silicone bumper.",
    features: [
      "18/8 stainless steel with sweat-free powder coat that fits backpack pockets",
      "Dishwasher-safe lid with replaceable silicone straw valves",
      "Eliminates $1.00–$1.50 daily bottled water or juice box purchases",
    ],
    categoryType: "bottle",
    queryUS: "14 oz insulated stainless steel kids water bottle straw lid",
    queryES: "botella agua termica infantil acero inoxidable pajita",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$15–$22",
  },
  MEAL_PREP_SILICONE_CUPS: {
    id: "meal-prep-silicone-cups",
    badge: "Top Budget Prep Hack",
    title: "Reusable Silicone Bento Divider Cups (24-Pack, Assorted Shapes)",
    subtitle:
      "Turn any standard container into a custom bento box and keep crackers crisp next to juicy fruit.",
    features: [
      "Food-grade BPA-free silicone, oven/freezer/dishwasher safe",
      "Separates wet and dry snacks to cut food waste by up to 30%",
      "Costs under $10 and replaces paper cupcake liners permanently",
    ],
    categoryType: "prep",
    queryUS: "reusable silicone bento lunch box divider cups 24 pack",
    queryES: "moldes silicona separadores fiambrera bento",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$8–$12",
  },
  SANDWICH_CUTTER_SEALER: {
    id: "sandwich-cutter-sealer",
    badge: "Beats Store-Bought Uncrustables",
    title: "Stainless Steel Pocket Sandwich Cutter & Sealer",
    subtitle:
      "Make homemade sealed PB&J or turkey pocket sandwiches for $0.45 each instead of $1.35+ store-bought boxes.",
    features: [
      "Crimps and seals bread edges cleanly in one press",
      "Pays for itself in under 2 weeks of school lunches",
      "Freezer-friendly batch prep: make 10 sandwiches on Sunday in 8 minutes",
    ],
    categoryType: "prep",
    queryUS: "stainless steel sandwich cutter and sealer uncrustable maker",
    queryES: "cortador sellador sandwiches acero inoxidable",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$9–$15",
  },
};

export function getProductsForCluster(
  cluster: string,
  focusQuery?: string
): [
  AmazonProductRecommendation,
  AmazonProductRecommendation,
  AmazonProductRecommendation,
] {
  const custom: AmazonProductRecommendation | null = focusQuery
    ? {
        id: `custom-${cluster}`,
        badge: "Top Topic Pick",
        title: `${focusQuery} — Top-Rated Amazon Selection`,
        subtitle:
          "Compare verified parent reviews, leakproof ratings, and current bundle pricing for this exact setup.",
        features: [
          "Hand-matched to this guide's lunchbox budget & durability criteria",
          "Supports US (Amazon.com) and Spain (Amazon.es) store routing",
          "Durable reusable gear that pays for itself over a 180-day school year",
        ],
        categoryType:
          cluster === "food-thermoses"
            ? "thermos"
            : cluster === "insulated-lunch-bags"
            ? "bag"
            : cluster === "kids-water-bottles"
            ? "bottle"
            : cluster === "snack-containers-ice-packs"
            ? "snack"
            : cluster === "meal-prep-tools"
            ? "prep"
            : "bento",
        queryUS: focusQuery,
        queryES: focusQuery,
        ctaLabel: "See Options on Amazon",
      }
    : null;

  switch (cluster) {
    case "bento-boxes":
      return [
        custom || AMAZON_CATALOG.BENTO_KIDS_5COMP,
        AMAZON_CATALOG.BENTO_STAINLESS_STEEL,
        AMAZON_CATALOG.BENTO_ADULT_TEEN,
      ];
    case "insulated-lunch-bags":
      return [
        custom || AMAZON_CATALOG.LUNCH_BAG_INSULATED_DUAL,
        AMAZON_CATALOG.LUNCH_BAG_FREEZABLE,
        AMAZON_CATALOG.ICE_PACKS_SLIM_4PACK,
      ];
    case "food-thermoses":
      return [
        custom || AMAZON_CATALOG.THERMOS_FUNTAINER_12OZ,
        AMAZON_CATALOG.THERMOS_OMIEBOX_COMBO,
        AMAZON_CATALOG.LUNCH_BAG_INSULATED_DUAL,
      ];
    case "snack-containers-ice-packs":
      return [
        custom || AMAZON_CATALOG.SNACK_DIP_CONTAINERS,
        AMAZON_CATALOG.ICE_PACKS_SLIM_4PACK,
        AMAZON_CATALOG.MEAL_PREP_SILICONE_CUPS,
      ];
    case "kids-water-bottles":
      return [
        custom || AMAZON_CATALOG.WATER_BOTTLE_KIDS_14OZ,
        AMAZON_CATALOG.LUNCH_BAG_INSULATED_DUAL,
        AMAZON_CATALOG.BENTO_KIDS_5COMP,
      ];
    case "meal-prep-tools":
      return [
        custom || AMAZON_CATALOG.SANDWICH_CUTTER_SEALER,
        AMAZON_CATALOG.MEAL_PREP_SILICONE_CUPS,
        AMAZON_CATALOG.SNACK_DIP_CONTAINERS,
      ];
    case "food-safety-cleaning":
      return [
        custom || AMAZON_CATALOG.ICE_PACKS_SLIM_4PACK,
        AMAZON_CATALOG.BENTO_STAINLESS_STEEL,
        AMAZON_CATALOG.LUNCH_BAG_FREEZABLE,
      ];
    default:
      return [
        custom || AMAZON_CATALOG.BENTO_KIDS_5COMP,
        AMAZON_CATALOG.THERMOS_FUNTAINER_12OZ,
        AMAZON_CATALOG.LUNCH_BAG_INSULATED_DUAL,
      ];
  }
}

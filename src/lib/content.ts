import fs from "node:fs";
import path from "node:path";
import { SITE_NAME, SITE_URL } from "./site";

export interface SeoPlanItem {
  id: number;
  type: "informational" | "transactional";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  title: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  uniqueVisualBrief: string;
  status: "pending" | "completed";
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface TransactionalPick {
  badge: string;
  name: string;
  bestFor: string;
  priceTier: string;
  amazonQueryUS: string;
  amazonQueryES: string;
  pros: string[];
  cons: string[];
  verdict: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ArticleData {
  slug: string;
  cluster: string;
  type: "informational" | "transactional";
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  image: string;
  imageAlt: string;
  amazonProductFocus: string;
  targetTransactionalSlug: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  comparisonPicks?: TransactionalPick[];
  faqs: FaqItem[];
}

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function readSeoPlan(): SeoPlanItem[] {
  if (!fs.existsSync(PLAN_PATH)) return [];
  try {
    const raw = fs.readFileSync(PLAN_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getAllArticles(): ArticleData[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  const list: ArticleData[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
      const data = JSON.parse(raw) as ArticleData;
      if (data && data.slug && data.cluster) {
        list.push(data);
      }
    } catch {
      // skip invalid file
    }
  }
  return list.sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));
}

export function getArticleBySlug(cluster: string, slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    const data = JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
    if (data.cluster !== cluster) return null;
    return data;
  } catch {
    return null;
  }
}

export function getRelatedClusterArticles(
  article: ArticleData,
  allArticles: ArticleData[],
  limit = 3
): { parentTransactional: ArticleData | null; siblings: ArticleData[] } {
  const parentTransactional =
    allArticles.find((a) => a.slug === article.targetTransactionalSlug) ||
    allArticles.find((a) => a.cluster === article.cluster && a.type === "transactional" && a.slug !== article.slug) ||
    null;

  const siblings = allArticles
    .filter(
      (a) =>
        a.cluster === article.cluster &&
        a.slug !== article.slug &&
        a.slug !== parentTransactional?.slug
    )
    .slice(0, limit);

  return { parentTransactional, siblings };
}

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: SITE_URL,
  email: "info@charlielingan.com",
  founder: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
  },
};

export function buildBreadcrumbLd(items: Array<{ name: string; url: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

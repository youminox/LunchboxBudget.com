#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images");

const AUTHOR_ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/lunchboxbudget-author";
const IMAGE_ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/lunchboxbudget-images";
const TOKEN = "lbb-img-2026";

fs.mkdirSync(ARTICLES_DIR, { recursive: true });
fs.mkdirSync(IMAGES_DIR, { recursive: true });

const CAMERA_ANGLES = [
  "45-degree overhead kitchen counter angle",
  "eye-level tabletop editorial framing with shallow depth of field",
  "overhead flat-lay composition on natural wood",
  "three-quarter close-up beside an open school backpack",
  "side-angle breakfast bar perspective with morning window light",
  "35mm documentary kitchen prep framing",
  "tight macro detail shot on a granite countertop",
  "wide family dining table morning packing angle",
];

const LIGHTING_STYLES = [
  "soft natural morning window sunlight",
  "bright clean afternoon kitchen daylight",
  "warm golden-hour kitchen counter glow",
  "crisp diffused overcast daylight",
  "warm under-cabinet and window mixed indoor light",
  "fresh early-morning cool natural light",
];

const SETTINGS = [
  "on a light oak butcher-block kitchen counter",
  "on a white quartz kitchen island with subtle veining",
  "on a warm walnut dining table next to a cloth napkin",
  "beside a school backpack on a mudroom bench",
  "on a stainless steel prep table in a bright US home kitchen",
  "on a checkered linen placemat by a sunny window",
  "on a dark slate countertop with fresh produce nearby",
];

const PALETTES = [
  "fresh sage green, crisp white, and warm wood tones",
  "warm terracotta, natural wood, and berry red accents",
  "navy blue, stainless steel silver, and bright citrus",
  "soft cream, forest green, and golden honey",
  "charcoal slate, pastel mint, and crisp apple red",
  "warm oak, cobalt blue, and fresh cucumber green",
];

function loadJson(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

function saveCompactArray(filePath, arr) {
  fs.writeFileSync(
    filePath,
    "[\n" + arr.map((item) => "  " + JSON.stringify(item)).join(",\n") + "\n]\n",
    "utf8"
  );
}

async function compressUnder100KB(rawBuffer, outPath) {
  const qualities = [80, 72, 65, 58, 50, 44, 38];
  for (const q of qualities) {
    const buf = await sharp(rawBuffer)
      .resize(960, 540, { fit: "cover", position: "center" })
      .webp({ quality: q, effort: 5 })
      .toBuffer();
    if (buf.length < 102400) {
      fs.writeFileSync(outPath, buf);
      return buf.length;
    }
  }
  const fallback = await sharp(rawBuffer)
    .resize(800, 450, { fit: "cover", position: "center" })
    .webp({ quality: 42, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, fallback);
  return fallback.length;
}

async function fetchWithRetry(url, body, retries = 3) {
  let lastErr = null;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-lbb-token": TOKEN,
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!data.ok) {
        const msg = String(data.error || `HTTP ${res.status}`);
        if (/OPENAI_BILLING_BLOCK|insufficient_quota|billing_hard_limit/i.test(msg)) {
          throw new Error(`FATAL_BILLING: ${msg}`);
        }
        throw new Error(msg);
      }
      return data;
    } catch (err) {
      lastErr = err;
      if (String(err.message).startsWith("FATAL_BILLING")) throw err;
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
  throw lastErr;
}

async function processItem(item) {
  const articlePath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  const imagePath = path.join(IMAGES_DIR, `${item.slug}.webp`);

  // 1. Author article if missing
  if (!fs.existsSync(articlePath)) {
    const authRes = await fetchWithRetry(AUTHOR_ENDPOINT, { item });
    const gen = authRes.article;
    if (!gen || !Array.isArray(gen.sections) || gen.sections.length === 0) {
      throw new Error(`Invalid article structure for ${item.slug}`);
    }
    if (item.type === "transactional" && (!Array.isArray(gen.comparisonPicks) || gen.comparisonPicks.length === 0)) {
      throw new Error(`Missing comparisonPicks for transactional ${item.slug}`);
    }
    const today = "2026-12-05";
    const fullArticle = {
      slug: item.slug,
      cluster: item.cluster,
      type: item.type,
      title: item.title,
      metaDescription: gen.metaDescription || item.searchIntentSummary,
      primaryKeyword: item.primaryKeyword,
      excerpt: gen.excerpt || item.searchIntentSummary,
      readTime: gen.readTime || "5 min read",
      publishedAt: today,
      updatedAt: today,
      image: `/images/${item.slug}.webp`,
      imageAlt: gen.imageAlt || item.uniqueVisualBrief,
      amazonProductFocus: item.amazonProductFocus,
      targetTransactionalSlug: item.targetTransactionalSlug,
      keyTakeaways: Array.isArray(gen.keyTakeaways) ? gen.keyTakeaways : [],
      ...(item.type === "transactional" ? { comparisonPicks: gen.comparisonPicks } : {}),
      sections: gen.sections,
      faqs: Array.isArray(gen.faqs) ? gen.faqs : [],
    };
    fs.writeFileSync(articlePath, JSON.stringify(fullArticle, null, 2), "utf8");
  }

  // 2. Generate & compress image < 100 KB if missing or >= 100 KB
  let promptEntry = null;
  let bytes = 0;
  if (fs.existsSync(imagePath) && fs.statSync(imagePath).size < 102400) {
    bytes = fs.statSync(imagePath).size;
  } else {
    const seed = item.id;
    const angle = CAMERA_ANGLES[seed % CAMERA_ANGLES.length];
    const lighting = LIGHTING_STYLES[(seed * 3 + 1) % LIGHTING_STYLES.length];
    const setting = SETTINGS[(seed * 5 + 2) % SETTINGS.length];
    const palette = PALETTES[(seed * 7 + 3) % PALETTES.length];
    const prompt = `${item.uniqueVisualBrief}, ${setting}, ${angle}, ${lighting}, color palette featuring ${palette}`;

    const imgRes = await fetchWithRetry(IMAGE_ENDPOINT, { slug: item.slug, prompt });
    const rawBuffer = Buffer.from(imgRes.b64, "base64");
    bytes = await compressUnder100KB(rawBuffer, imagePath);
    if (bytes >= 102400) {
      throw new Error(`Image exceeded 100KB (${bytes} bytes) for ${item.slug}`);
    }
    promptEntry = {
      slug: item.slug,
      subject: item.uniqueVisualBrief,
      action: "arranged neatly for a US school day",
      setting,
      lighting,
      palette,
      cameraAngle: angle,
      filePath: `/images/${item.slug}.webp`,
      bytes,
    };
  }

  return { slug: item.slug, bytes, promptEntry };
}

async function main() {
  const batchSize = Number(process.argv[2] || 25);
  const concurrency = Number(process.argv[3] || 5);

  const plan = loadJson(PLAN_PATH, []);
  const pending = plan.filter((p) => p.status === "pending").slice(0, batchSize);
  if (pending.length === 0) {
    console.log("ALL_COMPLETED: 0 pending items left.");
    return;
  }

  console.log(`Starting batch of ${pending.length} items (concurrency=${concurrency})...`);
  const usedPrompts = loadJson(USED_PROMPTS_PATH, []);
  const usedMap = new Map(usedPrompts.map((u) => [u.slug, u]));
  const completedSlugs = new Set();
  const failures = [];

  let cursor = 0;
  async function worker() {
    while (cursor < pending.length) {
      const idx = cursor++;
      const item = pending[idx];
      try {
        const res = await processItem(item);
        completedSlugs.add(res.slug);
        if (res.promptEntry) usedMap.set(res.slug, res.promptEntry);
        console.log(`  [OK] (${completedSlugs.size}/${pending.length}) ${item.slug} (${Math.round(res.bytes / 1024)}KB)`);
      } catch (err) {
        console.error(`  [ERR] ${item.slug}: ${err.message}`);
        failures.push({ slug: item.slug, error: err.message });
        if (String(err.message).startsWith("FATAL_BILLING")) {
          cursor = pending.length;
          break;
        }
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  // Atomic flush of seo-plan.json and used-image-prompts.json
  for (const item of plan) {
    if (completedSlugs.has(item.slug)) item.status = "completed";
  }
  saveCompactArray(PLAN_PATH, plan);
  saveCompactArray(USED_PROMPTS_PATH, Array.from(usedMap.values()));

  const totalDone = plan.filter((p) => p.status === "completed").length;
  console.log(`Batch finished: +${completedSlugs.size} completed (${totalDone}/${plan.length} total). Failures: ${failures.length}.`);
  if (failures.some((f) => String(f.error).startsWith("FATAL_BILLING"))) {
    process.exit(2);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

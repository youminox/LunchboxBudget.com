#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/lunchboxbudget-images";
const TOKEN = "lbb-img-2026";
const OUT_DIR = path.join(ROOT, "public", "images");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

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

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(entries) {
  fs.writeFileSync(
    USED_PROMPTS_PATH,
    "[\n" + entries.map((e) => "  " + JSON.stringify(e)).join(",\n") + "\n]\n",
    "utf8"
  );
}

function pickUniqueVariation(usedList, indexSeed, brief) {
  const angle = CAMERA_ANGLES[indexSeed % CAMERA_ANGLES.length];
  const lighting = LIGHTING_STYLES[(indexSeed * 3 + 1) % LIGHTING_STYLES.length];
  const setting = SETTINGS[(indexSeed * 5 + 2) % SETTINGS.length];
  const palette = PALETTES[(indexSeed * 7 + 3) % PALETTES.length];
  return {
    subject: brief,
    action: "arranged neatly for a US school day",
    setting,
    lighting,
    palette,
    cameraAngle: angle,
    prompt: `${brief}, ${setting}, ${angle}, ${lighting}, color palette featuring ${palette}`,
  };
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

export async function generateImageForSlug({ slug, visualBrief, seed = 0 }) {
  const outPath = path.join(OUT_DIR, `${slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size < 102400) {
      return { slug, bytes: stat.size, skipped: true };
    }
  }

  const used = loadUsedPrompts();
  const variation = pickUniqueVariation(used, seed + used.length, visualBrief);

  let lastErr = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-lbb-token": TOKEN,
        },
        body: JSON.stringify({
          slug,
          prompt: variation.prompt,
        }),
      });
      const data = await res.json();
      if (!data.ok || !data.b64) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      const rawBuffer = Buffer.from(data.b64, "base64");
      const finalBytes = await compressUnder100KB(rawBuffer, outPath);
      if (finalBytes >= 102400) {
        throw new Error(`Image exceeded 100KB (${finalBytes} bytes)`);
      }

      const filtered = used.filter((u) => u.slug !== slug);
      filtered.push({
        slug,
        subject: variation.subject,
        action: variation.action,
        setting: variation.setting,
        lighting: variation.lighting,
        palette: variation.palette,
        cameraAngle: variation.cameraAngle,
        filePath: `/images/${slug}.webp`,
        bytes: finalBytes,
      });
      saveUsedPrompts(filtered);

      return { slug, bytes: finalBytes, model: data.model, skipped: false };
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
  throw lastErr;
}

import { pathToFileURL } from "node:url";

// CLI execution: node scripts/generate-image.mjs <slug> "<visualBrief>" [seed]
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [, , slug, visualBrief, seedArg] = process.argv;
  if (!slug || !visualBrief) {
    console.error("Usage: node scripts/generate-image.mjs <slug> \"<visualBrief>\" [seed]");
    process.exit(1);
  }
  generateImageForSlug({ slug, visualBrief, seed: Number(seedArg || 0) })
    .then((res) => {
      console.log(JSON.stringify(res));
    })
    .catch((err) => {
      console.error("Image generation failed:", err.message);
      process.exit(1);
    });
}

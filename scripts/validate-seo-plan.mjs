#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");

if (!fs.existsSync(PLAN_PATH)) {
  console.error("ERROR: data/seo-plan.json not found");
  process.exit(1);
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

const transactional = plan.filter((p) => p.type === "transactional");
const informational = plan.filter((p) => p.type === "informational");

if (transactional.length !== 100) {
  errors.push(`Expected 100 transactional items, found ${transactional.length}`);
}
if (informational.length !== 300) {
  errors.push(`Expected 300 informational items, found ${informational.length}`);
}
if (plan.length !== 400) {
  errors.push(`Expected 400 total items, found ${plan.length}`);
}

const slugSet = new Set();
const kwSet = new Set();
const titleSet = new Set();
const transactionalSlugs = new Set(transactional.map((t) => t.slug));

for (const item of plan) {
  if (slugSet.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugSet.add(item.slug);

  const kw = item.primaryKeyword.trim().toLowerCase();
  if (kwSet.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  kwSet.add(kw);

  const t = item.title.trim().toLowerCase();
  if (titleSet.has(t)) errors.push(`Duplicate title: ${item.title}`);
  titleSet.add(t);

  if (item.type === "informational") {
    if (/^best\b|\bbuyer'?s guide\b|\breview\b/i.test(item.title)) {
      errors.push(`Informational item has commercial title: ${item.slug} -> ${item.title}`);
    }
    if (!transactionalSlugs.has(item.targetTransactionalSlug)) {
      errors.push(
        `Invalid targetTransactionalSlug on ${item.slug}: ${item.targetTransactionalSlug}`
      );
    }
  } else if (item.type === "transactional") {
    if (!/\bbest\b|\bvs\b|\breview\b|\bguide\b|\btop\b|\bcompare\b/i.test(item.title)) {
      errors.push(`Transactional item lacks commercial intent in title: ${item.slug} -> ${item.title}`);
    }
  }
}

if (errors.length > 0) {
  console.error("VALIDATION FAILED with", errors.length, "errors:");
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log(
  `VALIDATION PASSED: ${plan.length} total (${transactional.length} transactional, ${informational.length} informational), 0 duplicate slugs, 0 duplicate keywords, 0 funnel/cannibalization errors.`
);

"use client";

import { useEffect, useState } from "react";
import {
  AMAZON_TAG_ES,
  AMAZON_TAG_US,
  AmazonProductRecommendation,
  AmazonStoreRegion,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

interface AmazonAffiliateBoxProps {
  variant: "inline" | "showcase" | "sidebar";
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
}

function CategoryBadgeIcon({
  type,
}: {
  type: AmazonProductRecommendation["categoryType"];
}) {
  const icon =
    type === "bento"
      ? "🍱"
      : type === "bag"
      ? "🎒"
      : type === "thermos"
      ? "🍲"
      : type === "bottle"
      ? "💧"
      : type === "snack"
      ? "🧊"
      : "🔪";

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-300/70 bg-amber-500/15 text-xl">
      {icon}
    </div>
  );
}

export default function AmazonAffiliateBox({
  variant,
  sectionTitle,
  sectionSubtitle,
  products,
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const primaryProduct = products[0];
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";
  const activeTag = region === "ES" ? AMAZON_TAG_ES : AMAZON_TAG_US;

  if (variant === "inline") {
    const url = buildAmazonUrl(primaryProduct, region);
    return (
      <aside
        aria-label="Recommended Amazon Lunch Gear"
        className="my-8 rounded-2xl border-2 border-amber-400/80 bg-gradient-to-br from-[#fffdf8] via-[#fdf8eb] to-[#f8efdc] p-5 shadow-md sm:p-6"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-950">
            {primaryProduct.badge}
          </span>
          <div className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-stone-600">
            <span>Store:</span>
            <button
              type="button"
              onClick={() => setRegion("US")}
              className={`cursor-pointer rounded-full px-1.5 py-0.5 transition ${
                region === "US"
                  ? "bg-amber-500 font-extrabold text-stone-950"
                  : "hover:text-stone-900"
              }`}
              title={`Amazon USA (${AMAZON_TAG_US})`}
            >
              🇺🇸 US
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => setRegion("ES")}
              className={`cursor-pointer rounded-full px-1.5 py-0.5 transition ${
                region === "ES"
                  ? "bg-amber-500 font-extrabold text-stone-950"
                  : "hover:text-stone-900"
              }`}
              title={`Amazon Spain (${AMAZON_TAG_ES})`}
            >
              🇪🇸 ES
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <CategoryBadgeIcon type={primaryProduct.categoryType} />
            <div>
              <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
                {primaryProduct.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {primaryProduct.subtitle}
              </p>
            </div>
          </div>

          <div className="sm:shrink-0">
            <a
              href={url}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-sm transition hover:from-amber-300 hover:to-amber-400 sm:w-auto"
            >
              <span>{primaryProduct.ctaLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </aside>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className="rounded-2xl border-2 border-amber-400/70 bg-gradient-to-b from-[#fffdf8] to-[#f9f2e4] p-5 shadow-xs">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            🛒 Top Picks on {storeName}
          </span>
          <div className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white/80 px-2 py-0.5 text-[10px] font-bold text-stone-600">
            <button
              type="button"
              onClick={() => setRegion("US")}
              className={`cursor-pointer ${
                region === "US" ? "font-extrabold text-amber-700 underline" : ""
              }`}
            >
              🇺🇸 US
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setRegion("ES")}
              className={`cursor-pointer ${
                region === "ES" ? "font-extrabold text-amber-700 underline" : ""
              }`}
            >
              🇪🇸 ES
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {products.map((product) => {
            const url = buildAmazonUrl(product, region);
            return (
              <div
                key={product.id}
                className="rounded-xl border border-amber-200/80 bg-white p-3.5"
              >
                <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                  {product.badge}
                </span>
                <h4 className="mt-1.5 font-display text-sm font-extrabold leading-snug text-slate-900">
                  {product.title}
                </h4>
                <p className="mt-1 text-[11px] leading-snug text-slate-600">
                  {product.subtitle}
                </p>
                <a
                  href={url}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400"
                >
                  <span>Check on {storeName}</span>
                  <span>→</span>
                </a>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-center text-[10px] leading-tight text-slate-500">
          Official Amazon Associate links ({activeTag}).
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label="Recommended Amazon Lunch Gear Comparison"
      className="my-10 rounded-3xl border-2 border-amber-400/80 bg-gradient-to-br from-[#0f241e] via-[#133229] to-[#0a1915] p-6 text-white shadow-xl sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-300">
            🛒 LunchboxBudget Picks · Available on {storeName}
          </span>
          <h2 className="mt-2.5 font-display text-xl font-extrabold text-white sm:text-2xl">
            {sectionTitle}
          </h2>
          <p className="mt-1 text-xs text-slate-300 sm:text-sm">
            {sectionSubtitle}
          </p>
        </div>

        <div className="shrink-0 self-start rounded-xl border border-white/15 bg-white/10 p-1.5 text-xs sm:self-center">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setRegion("US")}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 font-bold transition ${
                region === "US"
                  ? "bg-amber-400 text-slate-950 shadow-2xs"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              🇺🇸 Amazon.com
            </button>
            <button
              type="button"
              onClick={() => setRegion("ES")}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 font-bold transition ${
                region === "ES"
                  ? "bg-amber-400 text-slate-950 shadow-2xs"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              🇪🇸 Amazon.es
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {products.map((product, index) => {
          const url = buildAmazonUrl(product, region);
          const isFeatured = index === 0;
          return (
            <div
              key={product.id}
              className={`flex flex-col justify-between rounded-2xl p-5 transition ${
                isFeatured
                  ? "border-2 border-amber-400 bg-gradient-to-b from-amber-50 to-white text-slate-900 shadow-lg"
                  : "border border-slate-200 bg-white/95 text-slate-900"
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                    isFeatured
                      ? "bg-amber-500 text-slate-950"
                      : "bg-amber-100 text-amber-900"
                  }`}
                >
                  {product.badge}
                </span>

                <div className="mt-3 flex items-start gap-3">
                  <CategoryBadgeIcon type={product.categoryType} />
                  <h3 className="font-display text-base font-extrabold leading-snug text-slate-900">
                    {product.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {product.subtitle}
                </p>

                <ul className="mt-3.5 space-y-1.5 border-t border-slate-200/80 pt-3 text-xs text-slate-700">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-1.5">
                      <span className="font-extrabold text-emerald-700">✓</span>
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <a
                  href={url}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-extrabold shadow-xs transition sm:text-sm ${
                    isFeatured
                      ? "bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 hover:from-amber-300 hover:to-amber-400"
                      : "bg-[#0f241e] text-white hover:bg-[#193b31]"
                  }`}
                >
                  <span>{product.ctaLabel}</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-center text-[11px] text-slate-400">
        As an Amazon Associate, LunchboxBudget.com earns from qualifying purchases at no extra cost to you. Active store: {storeName} ({activeTag}).
      </p>
    </section>
  );
}

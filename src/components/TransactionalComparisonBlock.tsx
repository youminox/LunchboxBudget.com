"use client";

import { useEffect, useState } from "react";
import type { TransactionalPick } from "@/lib/content";
import {
  AMAZON_TAG_ES,
  AMAZON_TAG_US,
  AmazonStoreRegion,
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

export default function TransactionalComparisonBlock({
  picks,
}: {
  picks: TransactionalPick[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  if (!picks || picks.length === 0) return null;

  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";
  const activeTag = region === "ES" ? AMAZON_TAG_ES : AMAZON_TAG_US;

  return (
    <section
      aria-label="Top Product Comparison"
      className="my-8 rounded-3xl border-2 border-amber-400/70 bg-gradient-to-b from-[#fffdf8] to-white p-5 shadow-md sm:p-7"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-amber-200/80 pb-4 sm:flex-row sm:items-center">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
            Side-by-Side Comparison · {storeName}
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900">
            Top Picks Tested for School Value
          </h2>
        </div>

        <div className="inline-flex items-center gap-1 self-start rounded-xl border border-slate-200 bg-white p-1 text-xs">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`cursor-pointer rounded-lg px-2.5 py-1 font-bold ${
              region === "US" ? "bg-amber-400 text-slate-950" : "text-slate-600"
            }`}
          >
            🇺🇸 US
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`cursor-pointer rounded-lg px-2.5 py-1 font-bold ${
              region === "ES" ? "bg-amber-400 text-slate-950" : "text-slate-600"
            }`}
          >
            🇪🇸 ES
          </button>
        </div>
      </div>

      {/* Quick Comparison Table */}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-amber-50/70 text-[11px] font-extrabold uppercase text-slate-600">
              <th className="p-3">Pick</th>
              <th className="p-3">Model / Option</th>
              <th className="p-3">Best For</th>
              <th className="p-3">Price Tier</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80">
            {picks.map((p) => {
              const url = buildAmazonSearchUrl(
                region === "ES" ? p.amazonQueryES : p.amazonQueryUS,
                region
              );
              return (
                <tr key={p.name} className="hover:bg-amber-50/30">
                  <td className="p-3">
                    <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-950">
                      {p.badge}
                    </span>
                  </td>
                  <td className="p-3 font-display font-extrabold text-slate-900">
                    {p.name}
                  </td>
                  <td className="p-3 text-slate-600">{p.bestFor}</td>
                  <td className="p-3 font-bold text-emerald-800">{p.priceTier}</td>
                  <td className="p-3 text-right">
                    <a
                      href={url}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 text-[11px] font-extrabold text-slate-950 hover:bg-amber-400"
                    >
                      Check Price →
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detailed Pick Cards with Pros & Cons */}
      <div className="mt-6 space-y-5">
        {picks.map((p, idx) => {
          const url = buildAmazonSearchUrl(
            region === "ES" ? p.amazonQueryES : p.amazonQueryUS,
            region
          );
          return (
            <div
              key={`${p.name}-${idx}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-900">
                    #{idx + 1} · {p.badge}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-extrabold text-slate-900">
                    {p.name}
                  </h3>
                  <p className="text-xs text-slate-600">
                    <strong>Best for:</strong> {p.bestFor} · <strong>Typical price:</strong>{" "}
                    {p.priceTier}
                  </p>
                </div>
                <a
                  href={url}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="btn btn-amber !px-5 !py-2.5 text-xs shrink-0"
                >
                  Check on {storeName} ↗
                </a>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-700">{p.verdict}</p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 text-xs">
                <div className="rounded-xl bg-emerald-50/70 p-3.5 border border-emerald-200/70">
                  <div className="font-extrabold text-emerald-900 mb-1.5">✓ Pros</div>
                  <ul className="space-y-1 text-slate-700">
                    {p.pros.map((pro) => (
                      <li key={pro}>• {pro}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-rose-50/60 p-3.5 border border-rose-200/70">
                  <div className="font-extrabold text-rose-900 mb-1.5">✕ Cons</div>
                  <ul className="space-y-1 text-slate-700">
                    {p.cons.map((con) => (
                      <li key={con}>• {con}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-center text-[10px] text-slate-500">
        Amazon Associate links active for {storeName} ({activeTag}).
      </p>
    </section>
  );
}

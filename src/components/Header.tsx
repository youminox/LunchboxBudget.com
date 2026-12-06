"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, OPEN_CHAT_EVENT } from "@/lib/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-950/10 bg-white/90 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[#0f241e]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-lg text-white shadow-sm">
            🍱
          </span>
          <span>
            Lunchbox<span className="text-emerald-700">Budget</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex">
          <Link href="/#calculator" className="hover:text-emerald-700 transition-colors">
            Cost Calculator
          </Link>
          <Link href="/budget-lunch-menus/" className="hover:text-emerald-700 transition-colors">
            Budget Menus
          </Link>
          <Link href="/bento-boxes/" className="hover:text-emerald-700 transition-colors">
            Bento Boxes
          </Link>
          <Link href="/food-thermoses/" className="hover:text-emerald-700 transition-colors">
            Thermoses
          </Link>
          <Link href="/insulated-lunch-bags/" className="hover:text-emerald-700 transition-colors">
            Lunch Bags
          </Link>
          <Link href="/school-lunch-economics/" className="hover:text-emerald-700 transition-colors">
            School vs. Home
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition cursor-pointer"
          >
            <span>💬</span>
            <span>Ask AI Advisor</span>
          </button>
          <Link
            href="/#calculator"
            className="btn btn-amber !px-4 !py-2 text-xs"
            data-magnetic
          >
            Calculate Savings
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <div className="grid grid-cols-2 gap-2.5 text-sm font-semibold text-slate-700">
            <Link href="/#calculator" onClick={() => setMenuOpen(false)} className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-800">
              🧮 Cost Calculator
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                {c.emoji} {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

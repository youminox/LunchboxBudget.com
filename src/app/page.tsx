import Link from "next/link";
import { CLUSTERS, SITE_NAME, SITE_URL } from "@/lib/site";
import { getAllArticles } from "@/lib/content";
import { AMAZON_CATALOG } from "@/lib/amazon";
import LunchCostCalculator from "@/components/LunchCostCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdBanner from "@/components/AdBanner";
import { JsonLd } from "@/components/Breadcrumbs";

const BUDGET_MENUS = [
  {
    day: "Monday",
    meal: "Classic PB&J + Gala Apple + Pretzels",
    cost: "$1.55",
    gear: "5-Compartment Bento Box",
    note: "Shelf-stable bread & nut butter keep prep under 4 minutes.",
  },
  {
    day: "Tuesday",
    meal: "Hot Penne & Turkey Meatballs + Clementine",
    cost: "$2.15",
    gear: "12 oz Vacuum Food Thermos",
    note: "Pre-heat thermos with boiling water for 5 mins so pasta stays 145°F+.",
  },
  {
    day: "Wednesday",
    meal: "Turkey & Cheddar Pinwheel Wrap + Baby Carrots",
    cost: "$2.35",
    gear: "Insulated Bag + Slim Ice Pack",
    note: "Bulk tortilla packs cut wrap cost to $0.41 per lunch.",
  },
  {
    day: "Thursday",
    meal: "DIY Pizza Lunchable (Pita, Marinara, Mozzarella)",
    cost: "$1.85",
    gear: "Leakproof Dip Cup + Bento",
    note: "Costs 55% less than store-bought prepackaged snack trays.",
  },
  {
    day: "Friday",
    meal: "Hummus, Pita Triangles, Cucumber & Yogurt Tube",
    cost: "$1.95",
    gear: "Freezable Lunch Tote",
    note: "100% nut-free classroom friendly and rich in plant protein.",
  },
];

export default function HomePage() {
  const articles = getAllArticles();
  const featuredArticles = articles.slice(0, 6);

  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} School Lunch Cost Calculator`,
    url: `${SITE_URL}/#calculator`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <main>
      <JsonLd data={webAppLd} />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0f241e] via-[#132e26] to-[#16382d] py-14 text-white sm:py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-extrabold text-emerald-300">
              🇺🇸 Built for US Families · 180-Day School Year Math
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Know the Real Cost of Every{" "}
              <span className="text-amber-300">Homemade School Lunch</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-emerald-100/85 sm:text-lg">
              Compare ingredient-by-ingredient packed lunch costs against your school district&apos;s daily cafeteria price—even if your school offers <strong>$0.00 free lunch</strong>. Discover under-$2.00 weekly menus and tested bento boxes, thermoses, and insulated bags.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link href="#calculator" className="btn btn-amber shine" data-magnetic>
                Calculate Monthly Difference →
              </Link>
              <Link
                href="/budget-lunch-menus/"
                className="btn border border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                Explore $2.00 Menus
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 text-xs">
              <div>
                <div className="font-display text-2xl font-extrabold text-amber-300">$1.55–$2.65</div>
                <div className="text-emerald-100/75">Avg. Home-Packed Lunch</div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-white">$3.25–$4.25</div>
                <div className="text-emerald-100/75">Typical Paid School Lunch</div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-lime-300">$340+/yr</div>
                <div className="text-emerald-100/75">Savings Per Child</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl">
              <img
                src="/images/home-hero.webp"
                alt="Freshly packed kids bento lunchbox with fruit, sandwich, and stainless steel thermos on a sunny US kitchen counter"
                width={960}
                height={540}
                className="aspect-video w-full rounded-2xl object-cover"
              />
              <div className="mt-2 flex items-center justify-between px-3 py-2 text-xs text-emerald-100/90">
                <span>Sample Bento: $2.18 / lunch</span>
                <span className="font-bold text-amber-300">Saves $25.40/mo vs $3.35 school</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CALCULATOR */}
      <section className="wrap -mt-8 relative z-10">
        <LunchCostCalculator />
      </section>

      <div className="wrap">
        <AdBanner slot="home-top-leaderboard" />
      </div>

      {/* BUDGET MENUS SECTION */}
      <section className="wrap py-10" data-reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              5-Day Meal Blueprint
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-[#0f241e]">
              Sample Weekly School Lunch Menu Under $10/Week
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Real US grocery store portion math using bulk staples—no pricey single-serve snack packs required.
            </p>
          </div>
          <Link
            href="/budget-lunch-menus/"
            className="text-sm font-extrabold text-emerald-700 hover:underline"
          >
            See all budget menu guides →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {BUDGET_MENUS.map((m) => (
            <article
              key={m.day}
              className="card-surface spot flex flex-col justify-between p-5 transition hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    {m.day}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-display text-xs font-extrabold text-emerald-900">
                    {m.cost}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-base font-extrabold leading-snug text-slate-900">
                  {m.meal}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{m.note}</p>
              </div>
              <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] font-bold text-amber-700">
                Gear: {m.gear}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* AMAZON FEATURED GEAR SHOWCASE */}
      <section className="wrap" data-reveal>
        <AmazonAffiliateBox
          variant="showcase"
          sectionTitle="Tested Lunchboxes, Bento Containers & Thermoses That Pay for Themselves"
          sectionSubtitle="Durable, leakproof gear prevents soggy sandwiches and food waste—the #1 reason kids throw away packed lunches."
          products={[
            AMAZON_CATALOG.BENTO_KIDS_5COMP,
            AMAZON_CATALOG.THERMOS_FUNTAINER_12OZ,
            AMAZON_CATALOG.LUNCH_BAG_INSULATED_DUAL,
          ]}
        />
      </section>

      {/* 10 SEMANTIC CLUSTERS (SILOS) */}
      <section className="wrap py-10" data-reveal>
        <div className="text-center">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            Complete Resource Library
          </span>
          <h2 className="mt-1 font-display text-3xl font-extrabold text-[#0f241e]">
            Explore Guides &amp; Reviews by Topic
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            Browse our 10 organized silos covering lunchbox economics, weekly grocery math, and gear buyer&apos;s guides.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              className="card-surface spot group flex flex-col justify-between p-5 transition hover:-translate-y-0.5 hover:border-emerald-400"
            >
              <div>
                <span className="text-2xl">{c.emoji}</span>
                <h3 className="mt-2.5 font-display text-base font-extrabold text-slate-900 group-hover:text-emerald-700">
                  {c.shortName}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                  {c.description}
                </p>
              </div>
              <span className="mt-4 text-xs font-extrabold text-emerald-700">
                Browse silo →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* LATEST PUBLISHED GUIDES */}
      {featuredArticles.length > 0 && (
        <section className="wrap py-8" data-reveal>
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                Freshly Published
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-[#0f241e]">
                Latest School Lunch Guides &amp; Gear Reviews
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {featuredArticles.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="card-surface spot group overflow-hidden transition hover:-translate-y-0.5"
              >
                <div className="aspect-video w-full overflow-hidden bg-slate-100">
                  <img
                    src={art.image}
                    alt={art.imageAlt}
                    width={960}
                    height={540}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                      art.type === "transactional"
                        ? "bg-amber-100 text-amber-900"
                        : "bg-emerald-100 text-emerald-900"
                    }`}
                  >
                    {art.type === "transactional" ? "Buyer's Guide" : "Cost & How-To"}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-slate-900 group-hover:text-emerald-700">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {art.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="wrap">
        <AdBanner slot="home-bottom-banner" />
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import { OWNER_LOCATION, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of LunchboxBudget.com",
  description:
    "Official owner profile, editorial accountability, and contact page for Carlos Eden Lingan Borja (Charlie Lingan), founder of LunchboxBudget.com.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of LunchboxBudget.com",
    description:
      "Meet Carlos Eden Lingan Borja (Charlie Lingan), legal owner and editorial director of LunchboxBudget.com, our US school lunch cost calculator and lunchbox gear guide.",
    url: PAGE_URL,
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${PAGE_URL}#profilepage`,
  url: PAGE_URL,
  name: "Carlos Eden Lingan Borja — Owner of LunchboxBudget.com",
  inLanguage: "en-US",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#owner`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    jobTitle: "Founder, Legal Owner & Editorial Director",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    homeLocation: {
      "@type": "Place",
      name: OWNER_LOCATION,
    },
    worksFor: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  },
};

export default function OwnerProfilePage() {
  return (
    <main className="bg-[#fafaf7] pb-12">
      <JsonLd data={profileSchema} />

      {/* Variant 3: Bright Mint-Editorial Top Showcase */}
      <section className="border-b border-[var(--line)] bg-gradient-to-b from-[#f0fdf4] via-[#f7fee7]/50 to-[#fafaf7] py-10 md:py-14">
        <div className="wrap max-w-5xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Carlos Eden Lingan Borja" },
            ]}
          />

          <div className="card-surface p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                Official Site Owner &amp; Publisher
              </span>
              <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                E-E-A-T &amp; Affiliate Transparency
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0f241e]">
              Carlos Eden Lingan Borja — Publisher &amp; Owner of LunchboxBudget.com
            </h1>

            <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#355248]">
              LunchboxBudget.com is legally owned and directed by{" "}
              <strong className="text-[#0f241e]">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              —founder, legal owner, and editorial director overseeing our US school lunch cost
              calculators, grocery budget menus, and family-tested lunchbox gear reviews.
            </p>

            {/* 3-Column Bento Summary Strip */}
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--line)] bg-[#f0fdf4]/70 p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                  Legal Holder
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#0f241e]">
                  CARLOS EDEN LINGAN BORJA
                </p>
                <p className="mt-0.5 text-xs text-[#556962]">
                  Professionally known as Charlie Lingan · {OWNER_LOCATION}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[#fafaf7] p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                  Compliance Framework
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#0f241e]">
                  AdSense, Amazon Associates &amp; E-E-A-T
                </p>
                <p className="mt-0.5 text-xs text-[#556962]">
                  Independent household math with disclosed affiliate links
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[#fafaf7] p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                  Official Contact Desk
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#0f241e]">
                  <a
                    href="mailto:info@charlielingan.com"
                    className="text-[#15803d] underline underline-offset-4 hover:text-[#14532d]"
                  >
                    info@charlielingan.com
                  </a>
                </p>
                <p className="mt-0.5 text-xs text-[#556962]">
                  Editorial corrections, pricing tips &amp; partnerships
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Flow (Variant 3: Stacked Editorial + Full-Width Dark Credential Band + Split Footer Row) */}
      <div className="wrap max-w-5xl mt-10 space-y-10">
        {/* Identity & Niche Purpose Split Cards */}
        <section className="grid gap-6 md:grid-cols-2">
          <article className="card-surface p-6 sm:p-8">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#15803d]">
              Publisher Accountability
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f241e]">
              Ownership Transparency and Editorial Standards at LunchboxBudget.com
            </h2>
            <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#355248]">
              <p>
                Parents comparing weekly grocery costs deserve to know exactly who builds the
                calculators and recommends lunch containers on this website. LunchboxBudget.com is
                independently owned by{" "}
                <strong className="text-[#0f241e]">
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                , who holds full legal ownership and editorial responsibility for every published
                guide, cost breakdown, and gear comparison.
              </p>
              <p>
                Our publishing workflow adheres strictly to{" "}
                <strong className="text-[#0f241e]">Google AdSense</strong> guidelines, the{" "}
                <strong className="text-[#0f241e]">Amazon Associates Operating Agreement</strong>,
                and Google&apos;s <strong className="text-[#0f241e]">E-E-A-T</strong>{" "}
                (Experience, Expertise, Authoritativeness, and Trustworthiness) standards. Product
                recommendations for bento boxes, insulated bags, and thermoses are chosen for
                durability and real cost-per-school-year value—never paid placements.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
              <Link
                href="/legal-notice/"
                className="rounded-full border border-[var(--line)] bg-[#f0fdf4] px-3.5 py-1.5 text-[#14532d] hover:border-[#15803d]"
              >
                Legal Notice
              </Link>
              <Link
                href="/affiliate-disclosure/"
                className="rounded-full border border-[var(--line)] bg-[#f0fdf4] px-3.5 py-1.5 text-[#14532d] hover:border-[#15803d]"
              >
                Affiliate Disclosure
              </Link>
              <Link
                href="/privacy-policy/"
                className="rounded-full border border-[var(--line)] bg-[#f0fdf4] px-3.5 py-1.5 text-[#14532d] hover:border-[#15803d]"
              >
                Privacy Policy
              </Link>
            </div>
          </article>

          <article className="card-surface p-6 sm:p-8 bg-gradient-to-br from-white to-[#f0fdf4]/40">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
              Practical Household Math
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f241e]">
              Why LunchboxBudget.com Breaks Down Real Homemade School Lunch Costs vs. US Cafeterias
            </h2>
            <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#355248]">
              <p>
                Many families assume packing lunch at home always saves money, while others wonder
                whether a $3.50 school cafeteria tray—or a $0 universal free school lunch—makes
                more financial sense once you include grocery inflation, snacks, ice packs, and
                replacement containers. LunchboxBudget.com was built to answer that exact kitchen-table
                question with transparent per-serving math.
              </p>
              <p>
                From under-$2.00 weekly meal plans and allergy-safe menus to leakproof bento boxes,
                insulated lunch totes, and wide-mouth food thermoses that keep soup safely above
                140°F, our tools and gear guides help busy US parents cut morning prep stress,
                avoid wasted food, and stretch every dollar of their school-year budget.
              </p>
            </div>
          </article>
        </section>

        {/* Full-Width Dark Forest Credential Band: Business Trajectory */}
        <section className="rounded-3xl border border-emerald-950/20 bg-[#0b1b16] p-7 sm:p-10 text-slate-200 shadow-lg">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              Founder Track Record &amp; Operating Ventures
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-white">
              Entrepreneurial Experience Behind LunchboxBudget.com: You Minox, Venzzio &amp; Proflimsa
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              Charlie Lingan is a digital entrepreneur and hands-on builder of established brands
              across web publishing, consumer commerce, and operational services. His background
              running practical, numbers-driven companies directly shapes how LunchboxBudget.com
              evaluates product durability, unit pricing, and honest buyer guidance.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-display text-lg font-extrabold text-emerald-300">You Minox</p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                Independent digital publishing and specialized utility web platforms designed to
                solve everyday cost and comparison decisions clearly.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-display text-lg font-extrabold text-lime-300">Venzzio</p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                Brand development and commercial strategy focused on reliable product positioning,
                transparent communication, and long-term buyer trust.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-display text-lg font-extrabold text-amber-300">Proflimsa</p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                Real-world operational and hygiene-conscious business experience reinforcing our
                attention to food safety, cleaning durability, and total cost of ownership.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom 2-Column Row: Official Founder Website + Direct Contact */}
        <section className="grid gap-6 md:grid-cols-2">
          <article className="card-surface p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#15803d]">
                Personal Hub &amp; Portfolio
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f241e]">
                Read More About the Founder Behind LunchboxBudget.com&apos;s Family Cost Guides
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#355248]">
                LunchboxBudget.com sits alongside a curated network of practical calculators and
                consumer buying guides built to simplify everyday financial choices. To explore his
                broader entrepreneurial projects, editorial philosophy, and brand-building work in
                greater detail, visit the official website of{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#15803d] underline decoration-emerald-500/60 underline-offset-4 hover:text-[#14532d]"
                >
                  Charlie Lingan
                </a>
                .
              </p>
            </div>
            <div className="mt-6 border-t border-[var(--line)] pt-4 text-xs text-[#556962]">
              Official publisher verification record for {SITE_NAME}.
            </div>
          </article>

          <article className="rounded-2xl border border-amber-300/60 bg-amber-50/70 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                Direct Editorial &amp; Commercial Contact
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f241e]">
                Send School Cafeteria Pricing Updates, Menu Ideas, or Inquiries to LunchboxBudget.com
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#355248]">
                Have updated district cafeteria lunch rates, a suggestion for a new budget meal
                calculator, an editorial correction, or a commercial partnership inquiry? Write
                directly to our official email address:
              </p>
            </div>
            <div className="mt-6 space-y-3">
              <a
                href="mailto:info@charlielingan.com"
                className="btn btn-primary w-full text-sm sm:text-base"
              >
                info@charlielingan.com
              </a>
              <p className="text-xs text-[#556962]">
                Direct messages sent to{" "}
                <a
                  href="mailto:info@charlielingan.com"
                  className="font-semibold text-[#14532d] underline"
                >
                  info@charlielingan.com
                </a>{" "}
                are handled by the legal owner and editorial desk.
              </p>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}

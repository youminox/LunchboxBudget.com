import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CLUSTERS, SITE_URL, getClusterMeta } from "@/lib/site";
import { buildBreadcrumbLd, getAllArticles } from "@/lib/content";
import { getProductsForCluster } from "@/lib/amazon";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdBanner from "@/components/AdBanner";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterMeta(cluster);
  if (!meta) return {};
  const url = `${SITE_URL}/${meta.slug}/`;
  return {
    title: `${meta.name} — Guides & Reviews`,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: { title: meta.name, description: meta.description, url },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = getClusterMeta(cluster);
  if (!meta) notFound();

  const all = getAllArticles().filter((a) => a.cluster === cluster);
  const transactional = all.filter((a) => a.type === "transactional");
  const informational = all.filter((a) => a.type === "informational");
  const products = getProductsForCluster(cluster);

  const breadcrumbLd = buildBreadcrumbLd([
    { name: "Home", url: `${SITE_URL}/` },
    { name: meta.name, url: `${SITE_URL}/${meta.slug}/` },
  ]);

  return (
    <main className="wrap py-10">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: meta.name },
        ]}
      />

      <header className="rounded-3xl bg-gradient-to-br from-[#0f241e] to-[#14532d] p-7 text-white sm:p-10">
        <span className="text-3xl">{meta.emoji}</span>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
          {meta.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-100/85 sm:text-base">
          {meta.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold">
          <span className="rounded-full bg-white/15 px-3 py-1">
            {transactional.length} Buyer&apos;s Guides
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1">
            {informational.length} Cost &amp; How-To Guides
          </span>
          <Link
            href="/#calculator"
            className="rounded-full bg-amber-400 px-3.5 py-1 text-slate-950 hover:bg-amber-300"
          >
            Open Lunch Cost Calculator →
          </Link>
        </div>
      </header>

      <AdBanner slot={`hub-${cluster}-top`} />

      {transactional.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-2xl font-extrabold text-[#0f241e]">
            🛒 Buyer&apos;s Guides &amp; Gear Comparisons
          </h2>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {transactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="card-surface spot group overflow-hidden p-4 transition hover:-translate-y-0.5"
              >
                <div className="aspect-video overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={art.image}
                    alt={art.imageAlt}
                    width={960}
                    height={540}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="mt-3 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-900">
                  Buyer&apos;s Guide
                </span>
                <h3 className="mt-1.5 font-display text-base font-extrabold text-slate-900 group-hover:text-emerald-700">
                  {art.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{art.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {informational.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-extrabold text-[#0f241e]">
            📘 Practical Guides, Cost Math &amp; Tips
          </h2>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {informational.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="card-surface spot group overflow-hidden p-4 transition hover:-translate-y-0.5"
              >
                <div className="aspect-video overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={art.image}
                    alt={art.imageAlt}
                    width={960}
                    height={540}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="mt-3 inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-emerald-900">
                  Guide · {art.readTime}
                </span>
                <h3 className="mt-1.5 font-display text-base font-extrabold text-slate-900 group-hover:text-emerald-700">
                  {art.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{art.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {all.length === 0 && (
        <div className="my-10 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
          Guides for this topic silo are being published. Use our{" "}
          <Link href="/#calculator" className="font-bold text-emerald-700 underline">
            Interactive School Lunch Cost Calculator
          </Link>{" "}
          or browse top gear picks below.
        </div>
      )}

      <AmazonAffiliateBox
        variant="showcase"
        sectionTitle={`Top-Rated ${meta.shortName} on Amazon`}
        sectionSubtitle="Compare durable school lunch gear with automatic Amazon.com (US) and Amazon.es (Spain) routing."
        products={products}
      />
    </main>
  );
}

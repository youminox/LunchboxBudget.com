import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_NAME, SITE_URL, getClusterMeta } from "@/lib/site";
import {
  buildBreadcrumbLd,
  getAllArticles,
  getArticleBySlug,
  getRelatedClusterArticles,
  organizationLd,
} from "@/lib/content";
import { getProductsForCluster } from "@/lib/amazon";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import TransactionalComparisonBlock from "@/components/TransactionalComparisonBlock";
import AdBanner from "@/components/AdBanner";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({
    cluster: a.cluster,
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}): Promise<Metadata> {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(cluster, slug);
  if (!article) return {};

  const url = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.metaDescription,
      url,
      images: [{ url: article.image, width: 960, height: 540, alt: article.imageAlt }],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}) {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(cluster, slug);
  if (!article) notFound();

  const clusterMeta = getClusterMeta(cluster);
  const allArticles = getAllArticles();
  const { parentTransactional, siblings } = getRelatedClusterArticles(article, allArticles, 3);
  const products = getProductsForCluster(cluster, article.amazonProductFocus);
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;

  const breadcrumbLd = buildBreadcrumbLd([
    { name: "Home", url: `${SITE_URL}/` },
    { name: clusterMeta?.name || cluster, url: `${SITE_URL}/${cluster}/` },
    { name: article.title, url: canonicalUrl },
  ]);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: [`${SITE_URL}${article.image}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Person", name: "Carlos Lingan Borja" },
    publisher: organizationLd,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
  };

  const faqLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  const itemListLd =
    article.type === "transactional" && article.comparisonPicks?.length
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.comparisonPicks.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.verdict,
          })),
        }
      : null;

  return (
    <main className="wrap py-8 sm:py-12">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={articleLd} />
      {faqLd && <JsonLd data={faqLd} />}
      {itemListLd && <JsonLd data={itemListLd} />}

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: clusterMeta?.shortName || cluster, href: `/${cluster}/` },
          { label: article.title },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Main Editorial / Transactional Column */}
        <article className="lg:col-span-8">
          <header>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span
                className={`rounded-full px-3 py-1 uppercase tracking-wider ${
                  article.type === "transactional"
                    ? "bg-amber-100 text-amber-950"
                    : "bg-emerald-100 text-emerald-950"
                }`}
              >
                {article.type === "transactional" ? "Buyer's Guide & Review" : "Cost & Practical Guide"}
              </span>
              <span className="text-slate-500">· {article.readTime}</span>
              <span className="text-slate-500">· Updated {article.updatedAt}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight text-[#0f241e] sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
              <img
                src={article.image}
                alt={article.imageAlt}
                width={960}
                height={540}
                className="aspect-video w-full object-cover"
              />
            </div>
          </header>

          {/* Key Takeaways Box */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <section className="my-7 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-emerald-900">
                Key Takeaways
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-sm text-slate-800">
                {article.keyTakeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-extrabold text-emerald-700">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Transactional Top Comparison Block */}
          {article.type === "transactional" && article.comparisonPicks && (
            <TransactionalComparisonBlock picks={article.comparisonPicks} />
          )}

          {/* Contextual Inline Amazon Card (Guaranteed on all Informational & Transactional pages) */}
          <AmazonAffiliateBox
            variant="inline"
            sectionTitle="Top Amazon Pick for This Guide"
            sectionSubtitle="Checked for durability, leak resistance, and school-year value."
            products={products}
          />

          <AdBanner slot={`article-${article.type}-mid`} />

          {/* Article Body Sections */}
          <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:font-extrabold prose-headings:text-[#0f241e] prose-a:text-emerald-700">
            {article.sections.map((sec, idx) => (
              <section key={`${sec.heading}-${idx}`} className="mt-8">
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul>
                    {sec.bullets.map((b, bi) => (
                      <li key={bi}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  <div className="not-prose my-5 overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 font-extrabold text-slate-700">
                          {sec.table.headers.map((h) => (
                            <th key={h} className="p-3">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {sec.table.rows.map((row, ri) => (
                          <tr key={ri} className="hover:bg-slate-50/70">
                            {row.map((cell, ci) => (
                              <td key={ci} className="p-3 text-slate-700">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Internal Cluster Link Callout */}
          {(parentTransactional || siblings.length > 0) && (
            <section className="my-10 rounded-2xl border border-emerald-200 bg-[#f6fbf8] p-6">
              <h2 className="font-display text-lg font-extrabold text-[#0f241e]">
                Related {clusterMeta?.shortName || "Lunchbox"} Guides
              </h2>
              <div className="mt-3 space-y-2.5 text-sm">
                {parentTransactional && parentTransactional.slug !== article.slug && (
                  <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-3.5">
                    <span className="text-[10px] font-extrabold uppercase text-amber-800">
                      Recommended Buyer&apos;s Guide
                    </span>
                    <div>
                      <Link
                        href={`/${parentTransactional.cluster}/${parentTransactional.slug}/`}
                        className="font-display font-extrabold text-slate-900 hover:text-emerald-700"
                      >
                        {parentTransactional.title} →
                      </Link>
                    </div>
                  </div>
                )}
                <ul className="space-y-2 pt-1">
                  {siblings.map((sib) => (
                    <li key={sib.slug}>
                      <Link
                        href={`/${sib.cluster}/${sib.slug}/`}
                        className="font-semibold text-emerald-800 hover:underline"
                      >
                        → {sib.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* FAQ Accordion / List */}
          {article.faqs && article.faqs.length > 0 && (
            <section className="my-10">
              <h2 className="font-display text-2xl font-extrabold text-[#0f241e]">
                Frequently Asked Questions
              </h2>
              <div className="mt-4 space-y-3">
                {article.faqs.map((f) => (
                  <details
                    key={f.question}
                    className="rounded-2xl border border-slate-200 bg-white p-4 open:border-emerald-300"
                  >
                    <summary className="cursor-pointer font-display text-sm font-extrabold text-slate-900">
                      {f.question}
                    </summary>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {f.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle="Recommended Gear for This Setup"
            sectionSubtitle={`Compare prices on Amazon.com (US) or Amazon.es (Spain) via ${SITE_NAME}.`}
            products={products}
          />
        </article>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-22 space-y-6">
            <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-[#0f241e] to-[#14532d] p-5 text-white shadow-md">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Free Savings Tool
              </div>
              <h3 className="mt-1 font-display text-lg font-extrabold">
                Compare Your Monthly Lunch Cost
              </h3>
              <p className="mt-1.5 text-xs text-emerald-100/85">
                Plug in your grocery prices and your school&apos;s daily meal rate (including $0 free lunch).
              </p>
              <Link
                href="/#calculator"
                className="btn btn-amber mt-4 w-full !py-2.5 text-xs"
              >
                Open Cost Calculator →
              </Link>
            </div>

            <AmazonAffiliateBox
              variant="sidebar"
              sectionTitle="Quick Amazon Picks"
              sectionSubtitle="School-tested gear"
              products={products}
            />

            <AdBanner slot="article-sidebar-rect" format="rectangle" />
          </div>
        </aside>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Amazon Associates affiliate disclosure for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <main className="wrap py-10 max-w-3xl">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Amazon Affiliate Disclosure" }]} />
      <h1 className="font-display text-3xl font-extrabold text-[#0f241e]">
        Amazon Affiliate Disclosure
      </h1>
      <div className="prose prose-slate mt-6 max-w-none text-sm leading-relaxed">
        <p>
          <strong>As an Amazon Associate, {SITE_NAME} earns from qualifying purchases.</strong>
        </p>
        <p>
          {SITE_NAME} ({SITE_URL}), owned by <strong>{OWNER_NAME}</strong> ({OWNER_LOCATION}, email:{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>), participates in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com (tag: <code>lunchboxbudget-20</code>) and Amazon.es (tag: <code>lunchboxbudget-21</code>).
        </p>
        <p>
          Clicking our product links never increases the price you pay on Amazon. Product prices and availability are accurate as of the date/time indicated on Amazon and are subject to change.
        </p>
      </div>
    </main>
  );
}

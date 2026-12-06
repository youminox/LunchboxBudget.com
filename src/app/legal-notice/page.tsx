import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal ownership and contact information for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <main className="wrap py-10 max-w-3xl">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Legal Notice & Contact" }]} />
      <h1 className="font-display text-3xl font-extrabold text-[#0f241e]">
        Legal Notice &amp; Contact
      </h1>
      <div className="prose prose-slate mt-6 max-w-none text-sm leading-relaxed">
        <p>
          In accordance with applicable digital transparency standards, the ownership details for{" "}
          <strong>{SITE_NAME}</strong> ({SITE_URL}) are listed below:
        </p>
        <ul>
          <li>
            <strong>Website Owner:</strong> {OWNER_NAME}
          </li>
          <li>
            <strong>Domicile:</strong> {OWNER_LOCATION}
          </li>
          <li>
            <strong>Contact Email:</strong>{" "}
            <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>
          </li>
          <li>
            <strong>Domain:</strong> {SITE_NAME}
          </li>
        </ul>
        <h2>Editorial &amp; Partnership Inquiries</h2>
        <p>
          For corrections, school district pricing updates, or business inquiries, please write to{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
        </p>
      </div>
    </main>
  );
}

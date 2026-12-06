import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_NAME} owned by ${OWNER_NAME}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <main className="wrap py-10 max-w-3xl">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
      <h1 className="font-display text-3xl font-extrabold text-[#0f241e]">Terms of Service</h1>
      <div className="prose prose-slate mt-6 max-w-none text-sm leading-relaxed">
        <p>
          By accessing {SITE_NAME} ({SITE_URL}), operated by <strong>{OWNER_NAME}</strong>, residing in{" "}
          <strong>{OWNER_LOCATION}</strong> (<a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>), you agree to these Terms of Service.
        </p>
        <h2>1. Informational &amp; Budgeting Purpose</h2>
        <p>
          All lunch cost estimates, grocery price breakdowns, weekly menus, and gear comparisons on {SITE_NAME} are provided for informational and educational budgeting purposes only. Actual supermarket prices, school district meal rates, and product availability vary by location and season.
        </p>
        <h2>2. Food Safety &amp; Allergies</h2>
        <p>
          Parents and guardians are solely responsible for verifying food allergies, school district nut-free policies, and safe food-storage temperatures (following USDA cold and hot holding guidelines).
        </p>
        <h2>3. Intellectual Property</h2>
        <p>
          All original articles, calculator logic, and visual assets on {SITE_NAME} belong to {OWNER_NAME}. Unauthorized scraping or republication is prohibited.
        </p>
      </div>
    </main>
  );
}

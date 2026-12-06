import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME} operated by ${OWNER_NAME}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="wrap py-10 max-w-3xl">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <h1 className="font-display text-3xl font-extrabold text-[#0f241e]">Privacy Policy</h1>
      <div className="prose prose-slate mt-6 max-w-none text-sm leading-relaxed">
        <p>
          <strong>Last updated:</strong> December 2026
        </p>
        <p>
          {SITE_NAME} ({SITE_URL}) is owned and operated by <strong>{OWNER_NAME}</strong>, residing in{" "}
          <strong>{OWNER_LOCATION}</strong>, contact email{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          When you use our School Lunch Cost Calculator, calculations run locally in your browser without storing personal financial data on our servers. If you use our optional AI Meal &amp; Cost Advisor chat widget, we store your conversation messages, an anonymous browser visitor ID, and clicked resource links to improve response quality and prevent abuse.
        </p>
        <h2>2. Cookies, Advertising &amp; Analytics</h2>
        <p>
          {SITE_NAME} may display third-party advertisements through Google AdSense. Google and its partners may use cookies to serve ads based on your prior visits to this website or other websites. You may opt out of personalized advertising by visiting Google&apos;s Ads Settings.
        </p>
        <h2>3. Amazon Associates Links</h2>
        <p>
          When you click an outbound product link to Amazon.com or Amazon.es, Amazon may place a tracking cookie in accordance with the Amazon Associates Program Operating Agreement.
        </p>
        <h2>4. Contact &amp; Data Requests</h2>
        <p>
          For any privacy inquiry or data deletion request, please email{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
        </p>
      </div>
    </main>
  );
}

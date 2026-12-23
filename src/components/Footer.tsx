import Link from "next/link";
import { CLUSTERS, OWNER_EMAIL, OWNER_LOCATION, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-emerald-950/10 bg-[#0b1b16] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-extrabold text-white">
              <span>🍱</span>
              <span>{SITE_NAME}</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Practical US family guide to homemade school lunch costs, free vs. paid cafeteria comparisons, budget weekly menus, and tested lunchbox gear.
            </p>
            <p className="mt-3 text-[11px] text-slate-400">
              As an Amazon Associate, {SITE_NAME} earns from qualifying purchases.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-emerald-400">
              Cost &amp; Meal Guides
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="hover:text-white transition-colors">
                    {c.emoji} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-emerald-400">
              Gear &amp; Safety Silos
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="hover:text-white transition-colors">
                    {c.emoji} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-emerald-400">
              Legal &amp; Disclosure
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white transition-colors">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-white transition-colors">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              {OWNER_LOCATION} ·{" "}
              <a href={`mailto:${OWNER_EMAIL}`} className="underline hover:text-white">
                {OWNER_EMAIL}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p>
            This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-emerald-400 underline-offset-4 hover:text-emerald-300 transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

interface AdBannerProps {
  slot: string;
  format?: "horizontal" | "rectangle";
  className?: string;
}

/**
 * Reserved-height Google AdSense container to prevent Cumulative Layout Shift (CLS).
 */
export default function AdBanner({
  slot,
  format = "horizontal",
  className = "",
}: AdBannerProps) {
  const heightClass = format === "rectangle" ? "min-h-[250px]" : "min-h-[100px]";

  return (
    <aside
      aria-label="Sponsored advertisement"
      data-ad-slot={slot}
      className={`my-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-200/80 bg-emerald-50/40 px-4 py-3 text-center ${heightClass} ${className}`}
    >
      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
        Advertisement · Google AdSense ({slot})
      </span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block" }}
        data-ad-client="ca-pub-1070738569472471"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

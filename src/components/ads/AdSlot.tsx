import Script from "next/script";

interface AdSlotProps {
  /** A short label for internal identification only. */
  id: string;
  className?: string;
  /** Reserves vertical height when AdSense is active to eliminate CLS. */
  minHeight?: number;
}

/**
 * AdSense-ready placement with CLS-safe height reservation.
 * Renders nothing when NEXT_PUBLIC_ADSENSE_CLIENT_ID is unset.
 */
export function AdSlot({ id, className = "", minHeight = 96 }: AdSlotProps) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  if (!clientId) return null;

  return (
    <aside
      aria-label="Advertisement"
      className={`w-full overflow-hidden rounded-lg border border-border bg-surface/60 px-3 py-2 ${className}`}
      style={{ minHeight }}
      data-ad-slot={id}
    >
      <p className="mb-1 text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
        Advertisement
      </p>
      <Script
        id={`adsbygoogle-init-${id}`}
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `(window.adsbygoogle = window.adsbygoogle || []).push({});`,
        }}
      />
      <ins
        className="adsbygoogle block"
        style={{ display: "block", minHeight: minHeight - 28 }}
        data-ad-client={clientId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

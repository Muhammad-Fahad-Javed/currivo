import Script from "next/script";

interface AdSlotProps {
  /** A short label for internal identification only, not shown to users. */
  id: string;
  className?: string;
}

/**
 * Reusable ad placement. Renders nothing (not even a placeholder box) unless
 * NEXT_PUBLIC_ADSENSE_CLIENT_ID is configured, so the layout never ships
 * empty ad chrome. Once configured, drop the real AdSense <ins> markup and
 * ad slot ID in here per placement.
 */
export function AdSlot({ id, className = "" }: AdSlotProps) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  if (!clientId) return null;

  return (
    <div className={`w-full ${className}`} data-ad-slot={id}>
      <Script
        id={`adsbygoogle-init-${id}`}
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `(window.adsbygoogle = window.adsbygoogle || []).push({});`,
        }}
      />
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}

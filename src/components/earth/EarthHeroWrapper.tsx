"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const EarthGlobe = dynamic(
  () => import("@/components/earth/EarthGlobe").then((m) => m.EarthGlobe),
  {
    ssr: false,
    loading: () => <EarthPlaceholder />,
  }
);

function EarthPlaceholder() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-[300px] w-full max-w-[480px] items-center justify-center sm:h-[380px] lg:h-[440px]">
        <div
          aria-label="Interactive 3D rotating Earth"
          role="img"
          className="h-60 w-60 rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_30%,#1e3a5f_0%,#0b1524_55%,#04070c_100%)] shadow-[0_0_60px_-15px_rgba(59,130,246,0.28)] sm:h-72 sm:w-72"
        />
      </div>
      <div className="mt-2 min-h-[28px]" />
    </div>
  );
}

export function EarthHeroWrapper({
  onSelectCurrency,
}: {
  onSelectCurrency: (currencyCode: string) => void;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setReady(true), { timeout: 350 });
      return () => win.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  if (!ready) return <EarthPlaceholder />;
  return <EarthGlobe onSelectCurrency={onSelectCurrency} />;
}

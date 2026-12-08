"use client";

import dynamic from "next/dynamic";

const EarthGlobe = dynamic(
  () => import("@/components/earth/EarthGlobe").then((m) => m.EarthGlobe),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] w-full max-w-[540px] items-center justify-center sm:h-[420px] lg:h-[500px]">
        <div className="relative h-60 w-60 overflow-hidden rounded-full border border-dark-border bg-dark-card sm:h-72 sm:w-72">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/textures/earth/earth_atmos_2048.jpg"
            alt="Loading interactive 3D Earth"
            className="h-full w-full object-cover opacity-75"
          />
        </div>
      </div>
    ),
  }
);

export function EarthHeroWrapper({
  onSelectCurrency,
}: {
  onSelectCurrency: (currencyCode: string) => void;
}) {
  return <EarthGlobe onSelectCurrency={onSelectCurrency} />;
}

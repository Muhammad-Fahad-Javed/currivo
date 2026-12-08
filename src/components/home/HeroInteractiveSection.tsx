"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { ConverterCard } from "@/components/converter/ConverterCard";
import { EarthHeroWrapper } from "@/components/earth/EarthHeroWrapper";
import type { HomepageContent } from "@/lib/cms/types";

export function HeroInteractiveSection({
  defaultFrom = "USD",
  defaultTo = "PKR",
  homepage,
}: {
  defaultFrom?: string;
  defaultTo?: string;
  homepage?: HomepageContent;
}) {
  const [selectedTo, setSelectedTo] = useState<string>(defaultTo);
  const showEarth = homepage?.heroShowEarth ?? true;
  const title = homepage?.heroTitle || "The world moves.\nYour money follows.";
  const subtitle =
    homepage?.heroSubtitle ||
    "Convert currencies, explore exchange rates and make smarter international money decisions.";

  return (
    <section className="dark-section relative overflow-hidden border-b border-dark-border bg-dark text-on-dark">
      <Container className="py-10 sm:py-14 lg:py-16">
        <div
          className={`grid grid-cols-1 gap-10 ${
            showEarth ? "lg:grid-cols-[1.05fr_0.95fr]" : "lg:grid-cols-1 max-w-3xl"
          } lg:items-center`}
        >
          <div className="animate-rise space-y-6">
            <div>
              <h1 className="heading-hero whitespace-pre-line text-on-dark">
                {title}
              </h1>
              <p className="mt-3.5 max-w-lg text-[15px] leading-relaxed text-on-dark-muted sm:text-base">
                {subtitle}
              </p>
            </div>

            <ConverterCard
              initialFrom={defaultFrom}
              initialTo={defaultTo}
              controlledTo={selectedTo}
              onToChange={setSelectedTo}
              initialAmount={homepage?.defaultAmount || 1000}
              darkHero
            />

            <div className="flex flex-wrap items-center gap-5 pt-0.5 text-sm">
              <Link
                href={homepage?.heroPrimaryHref || "/tools/currency-converter"}
                className="inline-flex items-center rounded bg-surface-elevated px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-elevated/90"
              >
                {homepage?.heroPrimaryLabel || "Open Full Converter"} →
              </Link>
              <Link
                href={homepage?.heroSecondaryHref || "/rates"}
                className="text-on-dark-muted transition-colors hover:text-on-dark"
              >
                {homepage?.heroSecondaryLabel || "Explore 36 exchange rates"}
              </Link>
            </div>
          </div>

          {showEarth && (
            <div className="animate-rise" style={{ animationDelay: "100ms" }}>
              <EarthHeroWrapper onSelectCurrency={(code) => setSelectedTo(code)} />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { RatesDirectoryClient } from "@/components/rates/RatesDirectoryClient";
import { getLatestRates } from "@/lib/currency/api";
import { featuredPairs, pairSlug } from "@/lib/currency/pairs";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Exchange Rates Directory — Live Indicative Mid-Market Rates",
  description:
    "Searchable directory of live indicative mid-market exchange rates across 36 global currencies with base currency switching, filtering, and sorting.",
  alternates: { canonical: "/rates" },
};

export default async function RatesPage() {
  const result = await getLatestRates("USD");

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-secondary">
          Rates Directory
        </p>
        <h1 className="heading-hero mt-2.5 text-ink">
          Global exchange rates
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          Switch base currency, filter by region, sort by rate magnitude, and jump straight into
          dedicated conversion pages for 36 world currencies.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
          Popular pairs:
        </span>
        {featuredPairs.slice(0, 8).map((p) => (
          <Link
            key={`${p.base}-${p.quote}`}
            href={`/convert/${pairSlug(p.base, p.quote)}`}
            className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-ink hover:text-ink"
          >
            {p.base}/{p.quote}
          </Link>
        ))}
      </div>

      {result.ok ? (
        <RatesDirectoryClient
          initialBase="USD"
          initialRates={result.data.rates}
          initialUpdatedAt={result.data.updatedAt}
          initialSource={result.data.source}
        />
      ) : (
        <p
          role="alert"
          className="mt-8 rounded-lg border border-negative/30 bg-negative-tint px-4 py-3 text-sm text-negative"
        >
          {result.error} Please refresh the page shortly.
        </p>
      )}
    </Container>
  );
}

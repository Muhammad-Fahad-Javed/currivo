import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { HistoricalRatesExplorer } from "@/components/converter/HistoricalRatesExplorer";

export const metadata: Metadata = {
  title: "Historical Exchange Rates — 7D to 1Y ECB Reference Charts",
  description:
    "Explore interactive historical exchange-rate charts across 7 days, 1 month, 3 months, 6 months, and 1 year using European Central Bank reference rates.",
  alternates: { canonical: "/historical-rates" },
};

export default function HistoricalRatesPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-secondary">
          Historical Data
        </p>
        <h1 className="mt-2.5 font-display text-4xl font-normal tracking-tight text-ink sm:text-5xl">
          Historical exchange rates
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          Inspect historical reference rates from the European Central Bank (via Frankfurter) across
          30 major currencies. Pairs outside ECB coverage display an explicit notice rather than
          synthetic estimates.
        </p>
      </div>

      <div className="mt-8">
        <HistoricalRatesExplorer initialBase="USD" initialQuote="BRL" />
      </div>

      <div className="mt-10 flex flex-wrap gap-3 text-sm">
        <Link
          href="/tools/currency-comparison"
          className="rounded-md border border-border bg-surface px-4 py-2 text-ink transition-colors hover:border-ink"
        >
          Currency Comparison Tool →
        </Link>
        <Link
          href="/data-sources"
          className="rounded-md border border-border bg-bg px-4 py-2 text-ink-secondary transition-colors hover:border-ink hover:text-ink"
        >
          Read Data Sources &amp; Methodology →
        </Link>
      </div>
    </Container>
  );
}

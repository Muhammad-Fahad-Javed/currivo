import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { HistoricalRatesExplorer } from "@/components/converter/HistoricalRatesExplorer";
import { AdSlot } from "@/components/ads/AdSlot";

export const metadata: Metadata = {
  title: "Historical Exchange Rates",
  description:
    "Explore how a currency pair has moved over the last 7, 30, 90, or 365 days, including the high, low, average, and percentage change.",
  alternates: { canonical: "/historical-rates" },
};

export default function HistoricalRatesPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">Tool</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Historical rates
        </h1>
        <p className="mt-3 text-ink-muted leading-relaxed">
          See how a currency pair has moved over time, sourced from published reference
          rates. Coverage is limited to major currencies tracked by our historical data
          provider — if a pair isn&rsquo;t available, we&rsquo;ll say so rather than estimate.
        </p>
      </div>

      <div className="mt-8">
        <HistoricalRatesExplorer />
      </div>

      <div className="mt-12 max-w-2xl">
        <AdSlot id="historical-below" />
      </div>
    </Container>
  );
}

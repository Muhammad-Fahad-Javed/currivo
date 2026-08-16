import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { HistoricalRatesExplorer } from "@/components/converter/HistoricalRatesExplorer";
import { ConverterCard } from "@/components/converter/ConverterCard";

export const metadata: Metadata = {
  title: "Currency Comparison",
  description: "Compare two currencies side by side: current rate, recent movement, and conversion examples.",
  alternates: { canonical: "/currency-comparison" },
};

export default function CurrencyComparisonPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">Tool</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Compare currencies
        </h1>
        <p className="mt-3 text-ink-muted leading-relaxed">
          Pick two currencies to see the current rate, how it has moved recently, and a
          quick conversion example.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-lg text-ink">Conversion example</h2>
          <div className="mt-3">
            <ConverterCard initialFrom="USD" initialTo="EUR" initialAmount={100} compact />
          </div>
        </div>
        <div>
          <h2 className="font-display text-lg text-ink">Recent movement</h2>
          <div className="mt-3">
            <HistoricalRatesExplorer />
          </div>
        </div>
      </div>
    </Container>
  );
}

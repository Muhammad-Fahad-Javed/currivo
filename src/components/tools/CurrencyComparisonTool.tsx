"use client";

import { ConverterCard } from "@/components/converter/ConverterCard";
import { HistoricalRatesExplorer } from "@/components/converter/HistoricalRatesExplorer";

export function CurrencyComparisonTool() {
  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
      <div>
        <h2 className="mb-3 font-display text-2xl text-ink">Live conversion check</h2>
        <ConverterCard initialFrom="USD" initialTo="BRL" initialAmount={1000} compact />
      </div>
      <div>
        <h2 className="mb-3 font-display text-2xl text-ink">Historical ECB movement</h2>
        <HistoricalRatesExplorer initialBase="USD" initialQuote="BRL" />
      </div>
    </div>
  );
}

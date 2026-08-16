"use client";

import { useEffect, useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { RateLineChart } from "@/components/charts/RateLineChart";
import { formatRate, formatPercent } from "@/lib/currency/format";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

const RANGES = [
  { label: "7D", days: 7 },
  { label: "30D", days: 30 },
  { label: "90D", days: 90 },
  { label: "1Y", days: 365 },
];

interface HistoricalData {
  points: { date: string; rate: number }[];
  source: string;
}

export function HistoricalRatesExplorer({
  initialBase = "USD",
  initialQuote = "EUR",
}: {
  initialBase?: string;
  initialQuote?: string;
}) {
  const [base, setBase] = useState(initialBase);
  const [quote, setQuote] = useState(initialQuote);
  const [days, setDays] = useState(30);
  const [result, setResult] = useState<{ data: HistoricalData | null; error: string | null; loading: boolean }>({
    data: null,
    error: null,
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      if (!cancelled) setResult((r) => ({ ...r, loading: true, error: null }));
    }, 0);

    fetch(`/api/historical?base=${base}&quote=${quote}&days=${days}`)
      .then(async (res) => {
        const json = await res.json();
        if (cancelled) return;
        if (!res.ok || !json.ok) {
          setResult({ data: null, error: json.error || "Historical data isn't available for this pair.", loading: false });
        } else {
          setResult({ data: json.data, error: null, loading: false });
        }
      })
      .catch(() => {
        if (!cancelled) setResult({ data: null, error: "Unable to reach the historical rate service.", loading: false });
      });

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [base, quote, days]);

  const { data, error, loading } = result;

  const rates = data?.points.map((p) => p.rate) ?? [];
  const high = rates.length ? Math.max(...rates) : null;
  const low = rates.length ? Math.min(...rates) : null;
  const avg = rates.length ? rates.reduce((a, b) => a + b, 0) / rates.length : null;
  const change =
    rates.length >= 2 ? ((rates[rates.length - 1] - rates[0]) / rates[0]) * 100 : null;

  return (
    <div className="rounded-sm border border-line bg-paper-raised p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid grid-cols-2 gap-4 sm:w-96">
          <CurrencySelect id="hist-base" label="Base" value={base} onChange={setBase} />
          <CurrencySelect id="hist-quote" label="Quote" value={quote} onChange={setQuote} />
        </div>
        <div className="flex gap-1 rounded-sm border border-line p-1">
          {RANGES.map((r) => (
            <button
              key={r.days}
              type="button"
              onClick={() => setDays(r.days)}
              className={`rounded-sm px-3 py-1.5 text-xs font-medium tabular ${
                days === r.days ? "bg-emerald text-white" : "text-ink-muted hover:text-ink"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {loading && <p className="text-sm text-ink-faint">Loading historical rates…</p>}
        {!loading && error && (
          <p role="alert" className="rounded-sm border border-rust/30 bg-rust/5 px-4 py-3 text-sm text-rust">
            {error}
          </p>
        )}
        {!loading && !error && data && (
          <>
            <RateLineChart points={data.points} />
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Stat label="High" value={high !== null ? formatRate(high) : "—"} />
              <Stat label="Low" value={low !== null ? formatRate(low) : "—"} />
              <Stat label="Average" value={avg !== null ? formatRate(avg) : "—"} />
              <Stat
                label="Change"
                value={change !== null ? formatPercent(change) : "—"}
                tone={change !== null ? (change >= 0 ? "up" : "down") : undefined}
              />
            </div>
            <p className="mt-4 text-xs text-ink-faint">Source: {data.source}</p>
          </>
        )}
      </div>

      <RateDisclaimer className="mt-6" />
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "up" | "down" }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-ink-faint">{label}</p>
      <p
        className={`mt-1 font-mono text-lg tabular ${
          tone === "up" ? "text-emerald-strong" : tone === "down" ? "text-rust" : "text-ink"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { RateLineChart } from "@/components/charts/RateLineChart";
import { formatRate, formatPercent } from "@/lib/currency/format";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

const RANGES = [
  { label: "1D", days: 1 },
  { label: "1W", days: 7 },
  { label: "1M", days: 30 },
  { label: "3M", days: 90 },
  { label: "6M", days: 180 },
  { label: "1Y", days: 365 },
  { label: "ALL", days: 0 },
];

const QUICK_PAIRS = [
  { base: "USD", quote: "BRL" },
  { base: "USD", quote: "EUR" },
  { base: "USD", quote: "GBP" },
  { base: "EUR", quote: "BRL" },
  { base: "USD", quote: "INR" },
  { base: "USD", quote: "JPY" },
];

interface HistoricalData {
  points: { date: string; rate: number }[];
  source: string;
}

export function HistoricalRatesExplorer({
  initialBase = "USD",
  initialQuote = "BRL",
}: {
  initialBase?: string;
  initialQuote?: string;
}) {
  const [base, setBase] = useState(initialBase);
  const [quote, setQuote] = useState(initialQuote);
  const [days, setDays] = useState(30);
  const [result, setResult] = useState<{
    data: HistoricalData | null;
    error: string | null;
    loading: boolean;
  }>({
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
          setResult({
            data: null,
            error: json.error || "Historical data isn't available for this pair.",
            loading: false,
          });
        } else {
          setResult({ data: json.data, error: null, loading: false });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResult({
            data: null,
            error: "Unable to reach the historical rate service.",
            loading: false,
          });
        }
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
    <div className="rounded-md border border-border bg-surface-elevated p-5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:w-[26rem]">
          <CurrencySelect id="hist-base" label="Base" value={base} onChange={setBase} />
          <CurrencySelect id="hist-quote" label="Quote" value={quote} onChange={setQuote} />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded border border-border bg-bg p-1">
          {RANGES.map((r) => (
            <button
              key={r.days}
              type="button"
              onClick={() => setDays(r.days)}
              className={`rounded-sm px-2.5 py-1 font-mono text-xs font-medium tabular transition-colors ${
                days === r.days
                  ? "bg-dark-card text-on-dark"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-ink-secondary">
          ECB pairs:
        </span>
        {QUICK_PAIRS.map((p) => {
          const active = p.base === base && p.quote === quote;
          return (
            <button
              key={`${p.base}-${p.quote}`}
              type="button"
              onClick={() => {
                setBase(p.base);
                setQuote(p.quote);
              }}
              className={`rounded border px-2 py-1 font-mono text-xs transition-colors ${
                active
                  ? "border-ink bg-dark-card text-on-dark"
                  : "border-border bg-bg text-ink-secondary hover:border-border-strong hover:text-ink"
              }`}
            >
              {p.base}/{p.quote}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        {loading && (
          <div className="flex h-[260px] items-center justify-center rounded-lg border border-border bg-surface/50">
            <p className="text-sm text-ink-subtle">Loading historical reference rates…</p>
          </div>
        )}
        {!loading && error && (
          <div
            role="alert"
            className="rounded-lg border border-border bg-surface px-4 py-4 text-sm text-ink-secondary"
          >
            <p className="font-medium text-ink">Historical series unavailable for {base}/{quote}</p>
            <p className="mt-1">{error}</p>
          </div>
        )}
        {!loading && !error && data && (
          <>
            <RateLineChart points={data.points} base={base} quote={quote} />
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 sm:grid-cols-4">
              <Stat label="Period High" value={high !== null ? formatRate(high) : "—"} />
              <Stat label="Period Low" value={low !== null ? formatRate(low) : "—"} />
              <Stat label="Period Average" value={avg !== null ? formatRate(avg) : "—"} />
              <Stat
                label="Period Change"
                value={change !== null ? formatPercent(change) : "—"}
                tone={change !== null ? (change >= 0 ? "up" : "down") : undefined}
              />
            </div>
            <p className="mt-4 text-xs text-ink-subtle">
              Source: {data.source} · {data.points[0].date} to{" "}
              {data.points[data.points.length - 1].date}
            </p>
          </>
        )}
      </div>

      <RateDisclaimer className="mt-5" />
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "up" | "down";
}) {
  return (
    <div className="rounded border border-border bg-bg px-3.5 py-2.5">
      <p className="text-xs text-ink-secondary">{label}</p>
      <p
        className={`mt-0.5 font-mono text-base font-medium tabular ${
          tone === "up"
            ? "text-positive"
            : tone === "down"
            ? "text-negative"
            : "text-ink"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

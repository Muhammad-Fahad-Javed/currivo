"use client";

import { useMemo, useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRate, formatRelativeTime } from "@/lib/currency/format";
import { RateDisclaimer } from "@/components/ui/Disclaimer";
import { trackEvent } from "@/lib/analytics/track";

interface ConverterCardProps {
  initialFrom?: string;
  initialTo?: string;
  initialAmount?: number;
  /** Compact hides the surrounding headline/prose, for embedding in a hero. */
  compact?: boolean;
}

export function ConverterCard({
  initialFrom = "USD",
  initialTo = "PKR",
  initialAmount = 100,
  compact = false,
}: ConverterCardProps) {
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [amount, setAmount] = useState<string>(String(initialAmount));
  const [copied, setCopied] = useState(false);
  const [swapping, setSwapping] = useState(false);

  const { rates, updatedAt, loading, error } = useRates(from);

  const numericAmount = Number(amount);
  const validAmount = amount.trim() !== "" && Number.isFinite(numericAmount) && numericAmount >= 0;

  const rate = rates?.[to];
  const result = rate !== undefined && validAmount ? numericAmount * rate : null;

  function handleSwap() {
    setSwapping(true);
    setFrom(to);
    setTo(from);
    trackEvent("currency_swapped", { from, to });
    window.setTimeout(() => setSwapping(false), 320);
  }

  async function handleCopy() {
    if (result === null) return;
    try {
      await navigator.clipboard.writeText(`${formatAmount(result, to)} ${to}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — fail silently, the value is already visible.
    }
  }

  function handleReset() {
    setFrom(initialFrom);
    setTo(initialTo);
    setAmount(String(initialAmount));
  }

  const status = useMemo(() => {
    if (loading) return { label: "Fetching rate…", tone: "muted" as const };
    if (error) return { label: "Rate unavailable", tone: "error" as const };
    if (!updatedAt) return { label: "—", tone: "muted" as const };
    return { label: `Updated ${formatRelativeTime(updatedAt)}`, tone: "ok" as const };
  }, [loading, error, updatedAt]);

  return (
    <div className="rounded-sm border border-line bg-paper-raised">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-display text-sm italic text-ink-muted">
          {compact ? "Quick convert" : "Currency converter"}
        </span>
        <StatusPill tone={status.tone} label={status.label} />
      </div>

      <div className="p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_1fr]">
          <div className="space-y-3">
            <CurrencySelect id="from-currency" label="From" value={from} onChange={setFrom} />
            <div>
              <label htmlFor="amount" className="block text-xs font-medium uppercase tracking-wide text-ink-faint">
                Amount
              </label>
              <input
                id="amount"
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => {
                  const v = e.target.value;
                  if (/^\d*\.?\d*$/.test(v)) setAmount(v);
                }}
                className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 font-mono text-lg tabular text-ink outline-none focus-visible:border-emerald"
                aria-invalid={!validAmount}
              />
              {!validAmount && amount.trim() !== "" && (
                <p className="mt-1 text-xs text-rust">Enter a valid, non-negative number.</p>
              )}
            </div>
          </div>

          <div className="flex items-end justify-center pb-2 sm:pb-0 sm:items-center">
            <button
              type="button"
              onClick={handleSwap}
              aria-label={`Swap ${from} and ${to}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper text-ink-muted transition-transform hover:text-emerald-strong sm:mt-6"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                style={{
                  transform: swapping ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 300ms ease",
                }}
              >
                <path d="M3 6l3-3 3 3M6 3v10M13 10l-3 3-3-3M10 13V3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="space-y-3">
            <CurrencySelect id="to-currency" label="To" value={to} onChange={setTo} />
            <div>
              <span className="block text-xs font-medium uppercase tracking-wide text-ink-faint">Result</span>
              <div
                className="mt-1.5 flex min-h-[46px] items-center rounded-sm border border-line bg-emerald-tint px-3 py-2.5 font-mono text-lg tabular text-emerald-strong"
                aria-live="polite"
              >
                {error ? (
                  <span className="text-sm text-rust">—</span>
                ) : result !== null ? (
                  `≈ ${formatAmount(result, to)} ${to}`
                ) : (
                  <span className="text-ink-faint">…</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-sm border border-rust/30 bg-rust/5 px-3 py-2 text-sm text-rust">
            {error} Try again in a moment, or check the amount and currencies you selected.
          </p>
        )}

        {!error && rate !== undefined && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="font-mono text-sm tabular text-ink-muted">
              1 {from} = {formatRate(rate)} {to}
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                disabled={result === null}
                className="text-sm font-medium text-emerald-strong transition-colors hover:text-emerald disabled:opacity-40"
              >
                {copied ? "Copied" : "Copy result"}
              </button>
              <span className="text-line-strong">·</span>
              <button
                type="button"
                onClick={handleReset}
                className="text-sm text-ink-muted transition-colors hover:text-ink"
              >
                Reset
              </button>
            </div>
          </div>
        )}

        <RateDisclaimer className="mt-4" />
      </div>
    </div>
  );
}

function StatusPill({ tone, label }: { tone: "ok" | "muted" | "error"; label: string }) {
  const dotColor = tone === "ok" ? "bg-emerald" : tone === "error" ? "bg-rust" : "bg-ink-faint";
  return (
    <span className="flex items-center gap-1.5 text-xs text-ink-faint">
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
      {label}
    </span>
  );
}

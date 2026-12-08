"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { ArrowUpDown, Check, Copy, RotateCcw } from "lucide-react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { AnimatedNumber } from "@/components/motion/MotionPrimitives";
import { useRates } from "@/lib/currency/useRates";
import { getCurrency } from "@/lib/currency/currencies";
import { formatAmount, formatRate, formatRelativeTime } from "@/lib/currency/format";
import { pairSlug } from "@/lib/currency/pairs";
import { RateDisclaimer } from "@/components/ui/Disclaimer";
import { trackEvent } from "@/lib/analytics/track";

interface ConverterCardProps {
  initialFrom?: string;
  initialTo?: string;
  controlledTo?: string;
  onToChange?: (code: string) => void;
  initialAmount?: number;
  compact?: boolean;
  elevated?: boolean;
  darkHero?: boolean;
}

export function ConverterCard({
  initialFrom = "USD",
  initialTo = "PKR",
  controlledTo,
  onToChange,
  initialAmount = 1000,
  compact = false,
  elevated = false,
  darkHero = false,
}: ConverterCardProps) {
  const [from, setFrom] = useState(initialFrom);
  const [internalTo, setInternalTo] = useState(initialTo);
  const to = controlledTo ?? internalTo;
  const setTo = useCallback(
    (code: string) => {
      setInternalTo(code);
      onToChange?.(code);
    },
    [onToChange]
  );

  const [amount, setAmount] = useState<string>(String(initialAmount));
  const [copied, setCopied] = useState(false);
  const [swapping, setSwapping] = useState(false);

  const { rates, updatedAt, loading, error } = useRates(from);

  const numericAmount = Number(amount);
  const validAmount =
    amount.trim() !== "" && Number.isFinite(numericAmount) && numericAmount >= 0;

  const rate = from === to ? 1 : rates?.[to];
  const result = rate !== undefined && validAmount ? numericAmount * rate : null;
  const toCurrency = getCurrency(to);

  const formatResult = useCallback((n: number) => formatAmount(n, to), [to]);

  function handleSwap() {
    setSwapping(true);
    const nextFrom = to;
    const nextTo = from;
    setFrom(nextFrom);
    setTo(nextTo);
    trackEvent("currency_swapped", { from: nextFrom, to: nextTo });
    window.setTimeout(() => setSwapping(false), 260);
  }

  async function handleCopy() {
    if (result === null) return;
    try {
      await navigator.clipboard.writeText(`${formatAmount(result, to)} ${to}`);
      setCopied(true);
      trackEvent("result_copied", { from, to });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  const timestampText = useMemo(() => {
    if (loading) return "Updating rate…";
    if (error) return "Rate unavailable";
    if (!updatedAt) return "Indicative mid-market";
    return `Updated ${formatRelativeTime(updatedAt)}`;
  }, [loading, error, updatedAt]);

  function handleReset() {
    setFrom(initialFrom);
    setTo(initialTo);
    setAmount(String(initialAmount));
  }

  if (darkHero) {
    return (
      <div className="rounded-2xl border border-[#24262a] bg-[#131416] p-3.5 text-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] sm:p-4">
        {/* Top row: From */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#26282d] bg-[#18191c] px-4 py-3.5">
          <div className="shrink-0">
            <CurrencySelect
              id="from-hero"
              label="From currency"
              value={from}
              compactDark
              onChange={(code) => {
                setFrom(code);
                trackEvent("currency_selected", { side: "from", code });
              }}
            />
          </div>

          <div className="flex min-w-0 flex-1 items-baseline justify-end gap-2">
            <input
              id="amount-hero"
              type="text"
              inputMode="decimal"
              aria-label="Amount to convert"
              value={amount}
              onChange={(e) => {
                const v = e.target.value;
                if (/^\d*\.?\d*$/.test(v)) {
                  setAmount(v);
                  trackEvent("converter_used", { from, to });
                }
              }}
              className="w-full min-w-0 border-0 bg-transparent p-0 text-right font-mono text-xl font-medium tabular text-white outline-none placeholder:text-white/35 sm:text-2xl"
              aria-invalid={!validAmount}
            />
            <span className="shrink-0 font-mono text-sm font-medium text-white/75">{from}</span>
          </div>
        </div>

        {/* Centered overlapping circular swap button */}
        <div className="relative z-10 -my-3 flex justify-center">
          <button
            type="button"
            onClick={handleSwap}
            aria-label={`Swap ${from} and ${to}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2e3036] bg-[#1f2024] text-white/80 shadow-md transition-colors hover:border-[#3e4149] hover:text-white"
          >
            <ArrowUpDown
              className="h-3.5 w-3.5 transition-transform duration-200"
              style={{ transform: swapping ? "rotate(180deg)" : "rotate(0deg)" }}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Bottom row: To */}
        <div
          className="flex items-center justify-between gap-3 rounded-xl border border-[#26282d] bg-[#18191c] px-4 py-3.5"
          aria-live="polite"
        >
          <div className="shrink-0">
            <CurrencySelect
              id="to-hero"
              label="To currency"
              value={to}
              compactDark
              onChange={(code) => {
                setTo(code);
                trackEvent("currency_selected", { side: "to", code });
              }}
            />
          </div>

          <div className="flex min-w-0 flex-1 items-baseline justify-end gap-2 font-mono text-xl font-medium tabular text-white sm:text-2xl">
            {error ? (
              <span className="text-sm text-red-400">—</span>
            ) : result !== null ? (
              <>
                <span className="truncate">
                  <AnimatedNumber value={result} format={formatResult} />
                </span>
                <span className="shrink-0 text-sm font-medium text-white/75">{to}</span>
              </>
            ) : (
              <span className="text-sm text-white/45">Loading…</span>
            )}
          </div>
        </div>

        {!validAmount && amount.trim() !== "" && (
          <p className="mt-2 px-1 text-xs text-red-400">Enter a valid, non-negative number.</p>
        )}
        {error && (
          <p role="alert" className="mt-2 px-1 text-xs text-red-400">
            {error}
          </p>
        )}

        {/* Footer status + Copy / Reset actions */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium text-white/90">
              <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span>Live Exchange Rates</span>
            </div>
            <p className="mt-0.5 truncate text-[11px] text-white/50">
              {!error && rate !== undefined ? `1 ${from} = ${formatRate(rate)} ${to} · ` : ""}
              {timestampText}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={result === null}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a2c31] bg-[#1c1d21] px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#3b3e45] hover:text-white disabled:opacity-40"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a2c31] bg-[#1c1d21] px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#3b3e45] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-md border border-border bg-surface-elevated text-ink ${
        elevated ? "shadow-[0_20px_50px_-24px_rgba(0,0,0,0.45)]" : ""
      }`}
    >
      {/* Top leg: Amount & Source Currency */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <label
              htmlFor={`amount-${compact ? "compact" : "main"}`}
              className="block text-xs font-medium text-ink-secondary"
            >
              You send
            </label>
            <input
              id={`amount-${compact ? "compact" : "main"}`}
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => {
                const v = e.target.value;
                if (/^\d*\.?\d*$/.test(v)) {
                  setAmount(v);
                  trackEvent("converter_used", { from, to });
                }
              }}
              className="mt-1 w-full border-0 bg-transparent p-0 font-mono text-3xl font-medium tabular text-ink outline-none placeholder:text-ink-subtle sm:text-[2.25rem]"
              aria-invalid={!validAmount}
            />
            {!validAmount && amount.trim() !== "" && (
              <p className="mt-1 text-xs text-negative">Enter a valid, non-negative number.</p>
            )}
          </div>

          <div className="w-full sm:w-52 shrink-0">
            <CurrencySelect
              id={`from-${compact ? "compact" : "main"}`}
              label="From"
              value={from}
              onChange={(code) => {
                setFrom(code);
                trackEvent("currency_selected", { side: "from", code });
              }}
            />
          </div>
        </div>
      </div>

      {/* Hairline divider + Swap */}
      <div className="relative border-t border-border">
        <div className="absolute left-6 top-0 -translate-y-1/2">
          <button
            type="button"
            onClick={handleSwap}
            aria-label={`Swap ${from} and ${to}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-ink transition-colors hover:border-ink hover:bg-dark-card hover:text-on-dark"
          >
            <ArrowUpDown
              className="h-3.5 w-3.5 transition-transform duration-200"
              style={{ transform: swapping ? "rotate(180deg)" : "rotate(0deg)" }}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Bottom leg: Converted Result & Target Currency */}
      <div className="p-5 pt-6 sm:p-6 sm:pt-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1" aria-live="polite">
            <span className="block text-xs font-medium text-ink-secondary">
              You receive
            </span>
            <div className="mt-1 flex items-baseline gap-2 font-mono text-3xl font-medium tabular text-ink sm:text-[2.25rem]">
              {error ? (
                <span className="text-base text-negative">—</span>
              ) : result !== null ? (
                <span className="truncate">
                  {toCurrency?.symbol}{" "}
                  <AnimatedNumber value={result} format={formatResult} />
                </span>
              ) : (
                <span className="text-base text-ink-subtle">Loading…</span>
              )}
            </div>
          </div>

          <div className="w-full sm:w-52 shrink-0">
            <CurrencySelect
              id={`to-${compact ? "compact" : "main"}`}
              label="To"
              value={to}
              onChange={(code) => {
                setTo(code);
                trackEvent("currency_selected", { side: "to", code });
              }}
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded border border-negative/30 bg-negative-tint px-3 py-2 text-xs text-negative"
          >
            {error}
          </p>
        )}

        {/* Exchange Rate & Action Footer */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-ink-secondary">
            {!error && rate !== undefined && (
              <span className="font-mono font-medium tabular text-ink">
                1 {from} = {formatRate(rate)} {to}
              </span>
            )}
            <span>·</span>
            <span>{timestampText}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              disabled={result === null}
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors hover:text-ink disabled:opacity-40"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-positive" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
            {from !== to && (
              <Link
                href={`/convert/${pairSlug(from, to)}`}
                className="font-medium text-ink underline underline-offset-4 hover:text-ink-secondary"
              >
                View {from}/{to} details →
              </Link>
            )}
          </div>
        </div>

        <RateDisclaimer className="mt-3" />
      </div>
    </div>
  );
}

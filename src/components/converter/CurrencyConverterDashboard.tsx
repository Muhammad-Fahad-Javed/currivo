"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { ArrowUpDown, Bell, Check, Copy } from "lucide-react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { AnimatedNumber } from "@/components/motion/MotionPrimitives";
import { useRates } from "@/lib/currency/useRates";
import { getCurrency } from "@/lib/currency/currencies";
import { formatAmount, formatRate, formatRelativeTime } from "@/lib/currency/format";
import { pairSlug } from "@/lib/currency/pairs";
import { trackEvent } from "@/lib/analytics/track";

const PRESET_AMOUNTS = [100, 500, 1000, 5000, 10000];
const COMMON_AMOUNTS = [1, 10, 100, 1000];

export function CurrencyConverterDashboard({
  initialFrom = "USD",
  initialTo = "PKR",
  initialAmount = 1000,
}: {
  initialFrom?: string;
  initialTo?: string;
  initialAmount?: number;
}) {
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [amount, setAmount] = useState<string>(String(initialAmount));
  const [copied, setCopied] = useState(false);
  const [swapping, setSwapping] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [targetRate, setTargetRate] = useState("");
  const [alertSaved, setAlertSaved] = useState(false);

  const { rates, updatedAt, loading, error } = useRates(from);

  const numericAmount = Number(amount);
  const validAmount =
    amount.trim() !== "" && Number.isFinite(numericAmount) && numericAmount >= 0;

  const rate = from === to ? 1 : rates?.[to];
  const reverseRate = rate && rate > 0 ? 1 / rate : undefined;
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
    window.setTimeout(() => setSwapping(false), 240);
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

  const updatedLabel = useMemo(() => {
    if (loading) return "Updating…";
    if (error) return "Unavailable";
    if (!updatedAt) return "Live";
    return formatRelativeTime(updatedAt);
  }, [loading, error, updatedAt]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.28fr_0.92fr] lg:items-start">
      {/* Left Main Converter Card */}
      <div className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-[0_14px_38px_-26px_rgba(0,0,0,0.16)] sm:p-7">
        {/* Top: You send */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <label
              htmlFor="dashboard-amount"
              className="block text-xs font-medium text-ink-secondary"
            >
              You send
            </label>
            <input
              id="dashboard-amount"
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
              className="mt-1.5 w-full border-0 bg-transparent p-0 font-mono text-4xl font-medium tracking-tight tabular text-ink outline-none placeholder:text-ink-subtle sm:text-[2.6rem]"
              aria-invalid={!validAmount}
            />
            {!validAmount && amount.trim() !== "" && (
              <p className="mt-1 text-xs text-negative">Enter a valid, non-negative number.</p>
            )}

            {/* Quick preset amount pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {PRESET_AMOUNTS.map((preset) => {
                const active = Number(amount) === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmount(String(preset));
                      trackEvent("converter_used", { from, to });
                    }}
                    className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                      active
                        ? "border-ink bg-surface font-semibold text-ink"
                        : "border-border bg-surface-elevated text-ink-secondary hover:border-ink hover:text-ink"
                    }`}
                  >
                    {preset.toLocaleString("en-US")}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="w-full shrink-0 sm:w-52">
            <CurrencySelect
              id="dashboard-from"
              label="From"
              value={from}
              onChange={(code) => {
                setFrom(code);
                trackEvent("currency_selected", { side: "from", code });
              }}
            />
          </div>
        </div>

        {/* Hairline Divider + Centered Dark Swap Button */}
        <div className="relative my-6 border-t border-border">
          <button
            type="button"
            onClick={handleSwap}
            aria-label={`Swap ${from} and ${to}`}
            className="absolute left-1/2 top-0 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#111111] text-white shadow-sm transition-transform hover:scale-105 hover:bg-black"
          >
            <ArrowUpDown
              className="h-4 w-4 transition-transform duration-200"
              style={{ transform: swapping ? "rotate(180deg)" : "rotate(0deg)" }}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Bottom: You receive */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1" aria-live="polite">
            <span className="block text-xs font-medium text-ink-secondary">
              You receive
            </span>
            <div className="mt-1.5 flex items-baseline gap-2 font-mono text-4xl font-medium tracking-tight tabular text-ink sm:text-[2.6rem]">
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

          <div className="w-full shrink-0 sm:w-52">
            <CurrencySelect
              id="dashboard-to"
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
            className="mt-4 rounded-lg border border-negative/30 bg-negative-tint px-3 py-2 text-xs text-negative"
          >
            {error}
          </p>
        )}

        {/* Bottom Summary Strip */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface px-4 py-3 text-xs">
          <div className="space-y-0.5">
            <p className="font-mono font-medium tabular text-ink">
              {rate !== undefined ? `1 ${from} = ${formatRate(rate)} ${to}` : `1 ${from} = — ${to}`}
            </p>
            <p className="font-mono text-ink-secondary tabular">
              {reverseRate !== undefined
                ? `1 ${to} = ${formatRate(reverseRate)} ${from}`
                : `1 ${to} = — ${from}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-ink-secondary">
              <span className="h-2 w-2 rounded-full bg-positive" aria-hidden="true" />
              <span>{updatedLabel}</span>
            </span>

            <button
              type="button"
              onClick={handleCopy}
              disabled={result === null}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 py-1.5 font-medium text-ink transition-colors hover:border-ink disabled:opacity-40"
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
                className="inline-flex items-center rounded-lg bg-[#111111] px-3.5 py-1.5 font-medium text-white transition-colors hover:bg-black"
              >
                {from}/{to} details →
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: 2x2 Stat Cards + Common Amounts */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-border bg-surface-elevated p-5">
            <p className="text-xs font-medium text-ink-secondary">Rate</p>
            <p className="mt-2 font-mono text-2xl font-medium tabular text-ink">
              {rate !== undefined ? formatRate(rate) : "—"}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface-elevated p-5">
            <p className="text-xs font-medium text-ink-secondary">Reverse</p>
            <p className="mt-2 font-mono text-2xl font-medium tabular text-ink">
              {reverseRate !== undefined ? formatRate(reverseRate) : "—"}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface-elevated p-5">
            <p className="text-xs font-medium text-ink-secondary">Updated</p>
            <p className="mt-2 font-mono text-xl font-medium tabular text-ink">
              {updatedLabel}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setAlertOpen((v) => !v);
              setAlertSaved(false);
            }}
            className="rounded-2xl border border-transparent bg-[#111111] p-5 text-left text-white transition-colors hover:bg-black"
          >
            <p className="flex items-center justify-between text-xs font-medium text-white/70">
              <span>Alert</span>
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            </p>
            <p className="mt-2 font-mono text-xl font-medium text-white">
              {alertSaved && targetRate ? `${targetRate} ${to}` : "Set target"}
            </p>
          </button>
        </div>

        {alertOpen && (
          <div className="rounded-2xl border border-border bg-surface-elevated p-4">
            <p className="text-xs font-medium text-ink">
              Target rate note ({from} → {to})
            </p>
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                inputMode="decimal"
                placeholder={rate !== undefined ? formatRate(rate) : "Target rate"}
                value={targetRate}
                onChange={(e) => setTargetRate(e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-border bg-bg px-3 py-1.5 font-mono text-sm text-ink outline-none focus:border-ink"
              />
              <button
                type="button"
                onClick={() => {
                  if (targetRate.trim()) {
                    setAlertSaved(true);
                    setAlertOpen(false);
                  }
                }}
                className="rounded-lg bg-[#111111] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-black"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {/* Common amounts card */}
        <div className="rounded-2xl border border-border bg-surface-elevated p-5">
          <h3 className="text-xs font-medium text-ink-secondary">Common amounts</h3>
          <div className="mt-3 divide-y divide-border">
            {COMMON_AMOUNTS.map((val) => {
              const converted = rate !== undefined ? val * rate : null;
              return (
                <div
                  key={val}
                  className="flex items-center justify-between py-2.5 text-sm first:pt-1 last:pb-1"
                >
                  <span className="font-mono font-medium tabular text-ink">
                    {val.toLocaleString("en-US")} {from}
                  </span>
                  <span className="font-mono tabular text-ink-secondary">
                    {converted !== null
                      ? `≈ ${formatAmount(converted, to)} ${to}`
                      : "—"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

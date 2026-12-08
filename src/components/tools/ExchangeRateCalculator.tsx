"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { CopyValueButton, DecimalInput, SummaryRow, ToolField } from "@/components/tools/ToolUi";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRate, formatRelativeTime } from "@/lib/currency/format";
import { calculateExchangeWithSpread, parseNonNegative } from "@/lib/tools/calculations";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

const UNITS = [1, 10, 50, 100, 500, 1000];

export function ExchangeRateCalculator() {
  const [amountStr, setAmountStr] = useState("1000");
  const [spreadStr, setSpreadStr] = useState("2.0");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("BRL");

  const { rates, updatedAt, loading, error } = useRates(from);
  const midRate = from === to ? 1 : rates?.[to];

  const amount = parseNonNegative(amountStr);
  const spread = parseNonNegative(spreadStr);

  const calc = calculateExchangeWithSpread({
    amount: amount.value,
    midRate: midRate ?? 0,
    spreadPct: spread.value,
  });

  return (
    <div className="rounded-xl border border-border bg-bg p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ToolField label="Amount">
          <DecimalInput value={amountStr} onChange={setAmountStr} />
        </ToolField>

        <ToolField label="Simulated provider spread (%)" hint="0% = pure mid-market">
          <DecimalInput value={spreadStr} onChange={setSpreadStr} />
        </ToolField>

        <CurrencySelect id="excalc-from" label="From currency" value={from} onChange={setFrom} />
        <CurrencySelect id="excalc-to" label="To currency" value={to} onChange={setTo} />
      </div>

      {error && <p className="mt-5 text-sm text-negative">{error}</p>}

      {!error && midRate !== undefined && (
        <>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-subtle">
                Mid-Market Benchmark
              </p>
              <p className="mt-1.5 font-mono text-2xl font-semibold tabular text-ink">
                {formatAmount(calc.midMarketResult, to)} {to}
              </p>
              <p className="mt-1 font-mono text-xs text-ink-secondary">
                1 {from} = {formatRate(midRate)} {to} · Inverse: {formatRate(calc.inverseMidRate)} {from}
              </p>
            </div>

            <div className="dark-section rounded-xl border border-dark-border bg-dark p-5 text-on-dark">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-muted">
                    After {spread.value}% Spread
                  </p>
                  <p className="mt-1.5 font-mono text-2xl font-semibold tabular text-on-dark">
                    {formatAmount(calc.effectiveResult, to)} {to}
                  </p>
                  <p className="mt-1 font-mono text-xs text-on-dark-muted">
                    Effective rate: {formatRate(calc.effectiveRate)} {to}
                  </p>
                </div>
                <CopyValueButton text={`${formatAmount(calc.effectiveResult, to)} ${to}`} />
              </div>
            </div>
          </div>

          <div className="mt-5 divide-y divide-border border-t border-border pt-3">
            <SummaryRow
              label="Spread cost vs. mid-market"
              value={`${formatAmount(calc.spreadCost, to)} ${to}`}
              strong
            />
          </div>

          <div className="mt-6 overflow-hidden rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface text-left text-[11px] uppercase tracking-[0.12em] text-ink-secondary">
                  <th className="px-4 py-2.5 font-medium">{from}</th>
                  <th className="px-4 py-2.5 text-right font-medium">Mid-market ({to})</th>
                  <th className="px-4 py-2.5 text-right font-medium">With {spread.value}% spread</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-mono text-xs tabular">
                {UNITS.map((u) => (
                  <tr key={u}>
                    <td className="px-4 py-2 text-ink-secondary">{formatAmount(u, from)}</td>
                    <td className="px-4 py-2 text-right text-ink">{formatAmount(u * midRate, to)}</td>
                    <td className="px-4 py-2 text-right text-ink-secondary">
                      {formatAmount(u * calc.effectiveRate, to)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {updatedAt && (
            <p className="mt-3 text-xs text-ink-subtle">
              Benchmark updated {formatRelativeTime(updatedAt)}
            </p>
          )}
        </>
      )}

      {loading && !midRate && <p className="mt-5 text-sm text-ink-subtle">Loading rates…</p>}
      <RateDisclaimer className="mt-4" />
    </div>
  );
}

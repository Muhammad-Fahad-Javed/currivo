"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { CopyValueButton, DecimalInput, ToolField } from "@/components/tools/ToolUi";
import { formatAmount } from "@/lib/currency/format";
import { calculateInflation, parseNonNegative } from "@/lib/tools/calculations";

export function InflationCalculator() {
  const [amountStr, setAmountStr] = useState("10000");
  const [rateStr, setRateStr] = useState("4.5");
  const [yearsStr, setYearsStr] = useState("10");
  const [currency, setCurrency] = useState("USD");

  const amount = parseNonNegative(amountStr);
  const annualRate = parseNonNegative(rateStr);
  const years = parseNonNegative(yearsStr);

  const calc = calculateInflation({
    amount: amount.value,
    annualRatePct: annualRate.value,
    years: years.value > 0 ? years.value : 1,
  });

  return (
    <div className="rounded-xl border border-border bg-bg p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ToolField label="Starting amount">
          <DecimalInput value={amountStr} onChange={setAmountStr} />
        </ToolField>

        <CurrencySelect
          id="inf-currency"
          label="Display currency"
          value={currency}
          onChange={setCurrency}
        />

        <ToolField label="Assumed annual inflation (%)" hint="e.g. 3.5 or 12">
          <DecimalInput value={rateStr} onChange={setRateStr} />
        </ToolField>

        <ToolField label="Time horizon (years)" hint="1–50">
          <DecimalInput value={yearsStr} onChange={setYearsStr} integerOnly />
        </ToolField>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="dark-section rounded-xl border border-dark-border bg-dark p-5 text-on-dark">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-muted">
            Future Equivalent Cost
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular">
            {formatAmount(calc.futureCost, currency)} {currency}
          </p>
          <p className="mt-1 text-xs text-on-dark-muted">
            Needed in {Math.min(Math.max(1, Math.round(years.value || 1)), 50)} yrs to match today
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-subtle">
            Purchasing Power Left
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular text-ink">
            {formatAmount(calc.purchasingPowerToday, currency)} {currency}
          </p>
          <p className="mt-1 text-xs text-ink-secondary">Real value in today&rsquo;s money</p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-subtle">
            Real Value Erosion
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular text-negative">
            −{calc.cumulativeLossPct.toFixed(1)}%
          </p>
          <div className="mt-2">
            <CopyValueButton
              label="Copy summary"
              text={`At ${annualRate.value}% inflation over ${years.value}y, ${formatAmount(amount.value, currency)} ${currency} needs ${formatAmount(calc.futureCost, currency)} ${currency} to keep parity.`}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface text-left text-[11px] uppercase tracking-[0.12em] text-ink-secondary">
              <th className="px-4 py-2.5 font-medium">Year</th>
              <th className="px-4 py-2.5 text-right font-medium">Future Equivalent</th>
              <th className="px-4 py-2.5 text-right font-medium">Today&rsquo;s Purchasing Power</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border font-mono text-xs tabular">
            {calc.schedule.slice(0, 10).map((row) => (
              <tr key={row.year}>
                <td className="px-4 py-2 text-ink-secondary">Year {row.year}</td>
                <td className="px-4 py-2 text-right text-ink">
                  {formatAmount(row.futureCost, currency)} {currency}
                </td>
                <td className="px-4 py-2 text-right text-ink-secondary">
                  {formatAmount(row.purchasingPower, currency)} {currency}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

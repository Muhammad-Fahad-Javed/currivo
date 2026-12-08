"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { CopyValueButton, DecimalInput, SummaryRow, ToolField } from "@/components/tools/ToolUi";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRelativeTime } from "@/lib/currency/format";
import { calculateTravelBudget, parseNonNegative } from "@/lib/tools/calculations";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

export function TravelMoneyCalculator() {
  const [daysStr, setDaysStr] = useState("10");
  const [dailyStr, setDailyStr] = useState("120");
  const [contingencyStr, setContingencyStr] = useState("10");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  const { rates, updatedAt, loading, error } = useRates(fromCurrency);
  const rate = fromCurrency === toCurrency ? 1 : rates?.[toCurrency];

  const days = parseNonNegative(daysStr);
  const daily = parseNonNegative(dailyStr);
  const contingency = parseNonNegative(contingencyStr);

  const calc = calculateTravelBudget({
    days: days.value,
    dailyBudget: daily.value,
    contingencyPct: contingency.value,
    rate: rate ?? 0,
  });

  return (
    <div className="rounded-xl border border-border bg-bg p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ToolField label="Trip duration (days)">
          <DecimalInput value={daysStr} onChange={setDaysStr} integerOnly />
        </ToolField>

        <ToolField label={`Daily spending budget (${fromCurrency})`}>
          <DecimalInput value={dailyStr} onChange={setDailyStr} />
        </ToolField>

        <CurrencySelect
          id="travel-from"
          label="Home / budget currency"
          value={fromCurrency}
          onChange={setFromCurrency}
        />
        <CurrencySelect
          id="travel-to"
          label="Destination currency"
          value={toCurrency}
          onChange={setToCurrency}
        />

        <ToolField label="Contingency buffer (%)" hint="Optional safety margin">
          <DecimalInput value={contingencyStr} onChange={setContingencyStr} />
        </ToolField>
      </div>

      <div className="mt-6 divide-y divide-border border-t border-border pt-4">
        <SummaryRow
          label={`Base budget (${days.value} days × ${formatAmount(daily.value, fromCurrency)})`}
          value={`${formatAmount(calc.baseSource, fromCurrency)} ${fromCurrency}`}
        />
        <SummaryRow
          label={`Contingency buffer (${contingency.value}%)`}
          value={`+ ${formatAmount(calc.bufferSource, fromCurrency)} ${fromCurrency}`}
        />
        <SummaryRow
          label="Total home budget"
          value={`${formatAmount(calc.totalSource, fromCurrency)} ${fromCurrency}`}
          strong
        />
      </div>

      <div className="dark-section mt-5 rounded-xl border border-dark-border bg-dark p-5 text-on-dark">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-muted">
              Estimated Destination Budget
            </p>
            {error ? (
              <p className="mt-1.5 text-sm text-red-400">{error}</p>
            ) : rate !== undefined && days.valid && daily.valid ? (
              <>
                <p className="mt-1.5 font-mono text-3xl font-semibold tabular text-on-dark">
                  ≈ {formatAmount(calc.totalTarget, toCurrency)} {toCurrency}
                </p>
                <p className="mt-2 font-mono text-xs text-on-dark-muted">
                  Daily spend equivalent: ≈ {formatAmount(calc.dailyTarget, toCurrency)} {toCurrency} / day
                </p>
              </>
            ) : (
              <p className="mt-1.5 text-sm text-on-dark-muted">
                {loading ? "Calculating…" : "Enter valid trip details."}
              </p>
            )}
          </div>
          {rate !== undefined && !error && (
            <CopyValueButton text={`${formatAmount(calc.totalTarget, toCurrency)} ${toCurrency}`} />
          )}
        </div>
        {updatedAt && !error && (
          <p className="mt-3 border-t border-dark-border pt-3 text-xs text-on-dark-muted">
            Rate updated {formatRelativeTime(updatedAt)}
          </p>
        )}
      </div>

      <RateDisclaimer className="mt-4" />
    </div>
  );
}

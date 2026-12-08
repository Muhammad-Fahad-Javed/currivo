"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { CopyValueButton, DecimalInput, SummaryRow, ToolField } from "@/components/tools/ToolUi";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRelativeTime } from "@/lib/currency/format";
import { calculateMonthlyIncome, parseNonNegative } from "@/lib/tools/calculations";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

type Basis = "hourly" | "daily" | "weekly" | "annual";

export function MonthlyIncomeCalculator() {
  const [amountStr, setAmountStr] = useState("45");
  const [basis, setBasis] = useState<Basis>("hourly");
  const [hoursStr, setHoursStr] = useState("35");
  const [daysStr, setDaysStr] = useState("5");
  const [deductionStr, setDeductionStr] = useState("15");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("PKR");

  const { rates, updatedAt, error } = useRates(fromCurrency);
  const rate = fromCurrency === toCurrency ? 1 : rates?.[toCurrency];

  const amount = parseNonNegative(amountStr);
  const hours = parseNonNegative(hoursStr);
  const days = parseNonNegative(daysStr);
  const deduction = parseNonNegative(deductionStr);

  const calc = calculateMonthlyIncome({
    amount: amount.value,
    basis,
    hoursPerWeek: hours.value > 0 ? hours.value : 40,
    daysPerWeek: days.value > 0 ? days.value : 5,
    deductionPct: deduction.value,
    rate: rate ?? 0,
  });

  return (
    <div className="rounded-xl border border-border bg-bg p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ToolField label="Earnings amount">
          <DecimalInput value={amountStr} onChange={setAmountStr} />
        </ToolField>

        <ToolField label="Rate basis">
          <select
            value={basis}
            onChange={(e) => setBasis(e.target.value as Basis)}
            className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink focus:bg-bg"
          >
            <option value="hourly">Hourly</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="annual">Annual</option>
          </select>
        </ToolField>

        {basis === "hourly" && (
          <ToolField label="Hours per week">
            <DecimalInput value={hoursStr} onChange={setHoursStr} />
          </ToolField>
        )}
        {basis === "daily" && (
          <ToolField label="Working days per week" hint="1–7">
            <DecimalInput value={daysStr} onChange={setDaysStr} integerOnly />
          </ToolField>
        )}

        <ToolField label="Tax &amp; deduction reserve (%)" hint="0–95%">
          <DecimalInput value={deductionStr} onChange={setDeductionStr} />
        </ToolField>

        <CurrencySelect
          id="mi-from"
          label="Source currency"
          value={fromCurrency}
          onChange={setFromCurrency}
        />
        <CurrencySelect
          id="mi-to"
          label="Local currency"
          value={toCurrency}
          onChange={setToCurrency}
        />
      </div>

      <div className="mt-6 divide-y divide-border border-t border-border pt-4">
        <SummaryRow
          label="Gross monthly income"
          value={`${formatAmount(calc.monthlyGrossSource, fromCurrency)} ${fromCurrency}`}
        />
        <SummaryRow
          label={`Net monthly income (after ${deduction.value}%)`}
          value={`${formatAmount(calc.monthlyNetSource, fromCurrency)} ${fromCurrency}`}
          strong
        />
        <SummaryRow
          label="Net annual income"
          value={`${formatAmount(calc.annualNetSource, fromCurrency)} ${fromCurrency}`}
        />
      </div>

      <div className="dark-section mt-5 rounded-xl border border-dark-border bg-dark p-5 text-on-dark">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-muted">
              Estimated Net Monthly in {toCurrency}
            </p>
            {error ? (
              <p className="mt-1.5 text-sm text-red-400">{error}</p>
            ) : rate !== undefined ? (
              <>
                <p className="mt-1.5 font-mono text-3xl font-semibold tabular text-on-dark">
                  ≈ {formatAmount(calc.monthlyNetTarget, toCurrency)} {toCurrency}
                </p>
                <p className="mt-2 font-mono text-xs text-on-dark-muted">
                  Annualized: ≈ {formatAmount(calc.annualNetTarget, toCurrency)} {toCurrency}
                  {updatedAt ? ` · updated ${formatRelativeTime(updatedAt)}` : ""}
                </p>
              </>
            ) : (
              <p className="mt-1.5 text-sm text-on-dark-muted">Fetching exchange rate…</p>
            )}
          </div>
          {rate !== undefined && !error && (
            <CopyValueButton text={`${formatAmount(calc.monthlyNetTarget, toCurrency)} ${toCurrency}`} />
          )}
        </div>
      </div>

      <RateDisclaimer className="mt-4" />
    </div>
  );
}

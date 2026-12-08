"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { CopyValueButton, DecimalInput, ToolField } from "@/components/tools/ToolUi";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRelativeTime } from "@/lib/currency/format";
import { convertSalaryAcrossPeriods, parseNonNegative, type PayPeriod } from "@/lib/tools/calculations";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

export function SalaryConverter() {
  const [amountStr, setAmountStr] = useState("60000");
  const [period, setPeriod] = useState<PayPeriod>("yearly");
  const [hoursStr, setHoursStr] = useState("40");
  const [weeksStr, setWeeksStr] = useState("52");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("BRL");

  const { rates, updatedAt, loading, error } = useRates(fromCurrency);
  const rate = fromCurrency === toCurrency ? 1 : rates?.[toCurrency];

  const amount = parseNonNegative(amountStr);
  const hours = parseNonNegative(hoursStr);
  const weeks = parseNonNegative(weeksStr);

  const calc = convertSalaryAcrossPeriods({
    amount: amount.value,
    period,
    hoursPerWeek: hours.value > 0 ? hours.value : 40,
    weeksPerYear: weeks.value > 0 ? weeks.value : 52,
    rate: rate ?? 0,
  });

  return (
    <div className="rounded-xl border border-border bg-bg p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ToolField
          label="Salary amount"
          error={!amount.valid && amountStr ? "Enter a valid non-negative number." : undefined}
        >
          <DecimalInput value={amountStr} onChange={setAmountStr} />
        </ToolField>

        <ToolField label="Pay period">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as PayPeriod)}
            className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink focus:bg-bg"
          >
            <option value="hourly">Hourly</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </ToolField>

        <CurrencySelect
          id="salary-from"
          label="Salary currency"
          value={fromCurrency}
          onChange={setFromCurrency}
        />
        <CurrencySelect
          id="salary-to"
          label="Convert to"
          value={toCurrency}
          onChange={setToCurrency}
        />

        <ToolField label="Hours per week" hint="Default 40">
          <DecimalInput value={hoursStr} onChange={setHoursStr} />
        </ToolField>

        <ToolField label="Paid weeks per year" hint="1–52">
          <DecimalInput value={weeksStr} onChange={setWeeksStr} integerOnly />
        </ToolField>
      </div>

      <div className="mt-6 border-t border-border pt-6">
        {error ? (
          <p className="text-sm text-negative">{error}</p>
        ) : rate !== undefined && amount.valid ? (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Equivalent label="Hourly" value={calc.hourlyTarget} currency={toCurrency} />
              <Equivalent label="Weekly" value={calc.weeklyTarget} currency={toCurrency} />
              <Equivalent label="Monthly" value={calc.monthlyTarget} currency={toCurrency} />
              <Equivalent label="Annual" value={calc.annualTarget} currency={toCurrency} dark />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-ink-subtle">
                {updatedAt ? `Benchmark updated ${formatRelativeTime(updatedAt)}` : ""}
              </p>
              <CopyValueButton
                label="Copy monthly & annual"
                text={`Monthly: ${formatAmount(calc.monthlyTarget, toCurrency)} ${toCurrency} | Annual: ${formatAmount(calc.annualTarget, toCurrency)} ${toCurrency}`}
              />
            </div>
          </>
        ) : (
          <p className="text-sm text-ink-subtle">
            {loading ? "Calculating…" : "Enter a valid salary amount."}
          </p>
        )}
      </div>

      <RateDisclaimer className="mt-4" />
    </div>
  );
}

function Equivalent({
  label,
  value,
  currency,
  dark = false,
}: {
  label: string;
  value: number;
  currency: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        dark
          ? "dark-section border-dark-border bg-dark text-on-dark"
          : "border-border bg-surface text-ink"
      }`}
    >
      <p
        className={`text-[11px] font-medium uppercase tracking-[0.14em] ${
          dark ? "text-on-dark-muted" : "text-ink-subtle"
        }`}
      >
        {label}
      </p>
      <p className="mt-1.5 font-mono text-lg font-semibold tabular">
        {formatAmount(value, currency)} <span className="text-xs font-normal">{currency}</span>
      </p>
    </div>
  );
}

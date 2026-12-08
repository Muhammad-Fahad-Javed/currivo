"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { CopyValueButton, DecimalInput, SummaryRow, ToolField } from "@/components/tools/ToolUi";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRelativeTime } from "@/lib/currency/format";
import { calculateHourlyRate, parseNonNegative } from "@/lib/tools/calculations";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

export function HourlyRateCalculator() {
  const [targetNetStr, setTargetNetStr] = useState("60000");
  const [expensesStr, setExpensesStr] = useState("6000");
  const [taxStr, setTaxStr] = useState("20");
  const [hoursStr, setHoursStr] = useState("28");
  const [weeksStr, setWeeksStr] = useState("48");
  const [billCurrency, setBillCurrency] = useState("USD");
  const [homeCurrency, setHomeCurrency] = useState("BRL");

  const { rates, updatedAt, error } = useRates(billCurrency);
  const rate = billCurrency === homeCurrency ? 1 : rates?.[homeCurrency];

  const targetNet = parseNonNegative(targetNetStr);
  const expenses = parseNonNegative(expensesStr);
  const tax = parseNonNegative(taxStr);
  const hours = parseNonNegative(hoursStr);
  const weeks = parseNonNegative(weeksStr);

  const calc = calculateHourlyRate({
    targetNetAnnual: targetNet.value,
    annualExpenses: expenses.value,
    taxReservePct: tax.value,
    billableHoursPerWeek: hours.value > 0 ? hours.value : 1,
    workingWeeksPerYear: weeks.value > 0 ? weeks.value : 1,
    rate: rate ?? 0,
  });

  return (
    <div className="rounded-xl border border-border bg-bg p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ToolField label={`Target annual net income (${billCurrency})`}>
          <DecimalInput value={targetNetStr} onChange={setTargetNetStr} />
        </ToolField>

        <ToolField label={`Annual business expenses (${billCurrency})`}>
          <DecimalInput value={expensesStr} onChange={setExpensesStr} />
        </ToolField>

        <ToolField label="Tax &amp; benefits reserve (%)" hint="0–85%">
          <DecimalInput value={taxStr} onChange={setTaxStr} />
        </ToolField>

        <ToolField label="Billable hours per week" hint="Typically 20–35">
          <DecimalInput value={hoursStr} onChange={setHoursStr} />
        </ToolField>

        <ToolField label="Working weeks per year" hint="1–52">
          <DecimalInput value={weeksStr} onChange={setWeeksStr} integerOnly />
        </ToolField>

        <div className="grid grid-cols-2 gap-3">
          <CurrencySelect
            id="hr-bill"
            label="Billing"
            value={billCurrency}
            onChange={setBillCurrency}
          />
          <CurrencySelect
            id="hr-home"
            label="Home"
            value={homeCurrency}
            onChange={setHomeCurrency}
          />
        </div>
      </div>

      <div className="mt-6 divide-y divide-border border-t border-border pt-4">
        <SummaryRow
          label="Required annual gross revenue"
          value={`${formatAmount(calc.grossNeeded, billCurrency)} ${billCurrency}`}
        />
        <SummaryRow
          label="Total annual billable hours"
          value={`${calc.annualBillableHours.toLocaleString("en-US")} hrs`}
        />
        <SummaryRow
          label="Equivalent day rate (8 hrs)"
          value={`${formatAmount(calc.dayRateSource, billCurrency)} ${billCurrency}`}
        />
      </div>

      <div className="dark-section mt-5 rounded-xl border border-dark-border bg-dark p-5 text-on-dark">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-muted">
              Recommended Hourly Billing Rate
            </p>
            <p className="mt-1.5 font-mono text-3xl font-semibold tabular text-on-dark">
              {formatAmount(calc.hourlySource, billCurrency)} {billCurrency} / hr
            </p>
            {!error && rate !== undefined && (
              <p className="mt-2 font-mono text-xs text-on-dark-muted">
                ≈ {formatAmount(calc.hourlyTarget, homeCurrency)} {homeCurrency} / hr
                {updatedAt ? ` · updated ${formatRelativeTime(updatedAt)}` : ""}
              </p>
            )}
          </div>
          <CopyValueButton text={`${formatAmount(calc.hourlySource, billCurrency)} ${billCurrency}/hr`} />
        </div>
      </div>

      <RateDisclaimer className="mt-4" />
    </div>
  );
}

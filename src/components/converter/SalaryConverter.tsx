"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRelativeTime } from "@/lib/currency/format";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

type Period = "hourly" | "weekly" | "monthly" | "yearly";

const HOURS_PER_WEEK = 40;
const WEEKS_PER_YEAR = 52;

function toYearly(amount: number, period: Period): number {
  switch (period) {
    case "hourly":
      return amount * HOURS_PER_WEEK * WEEKS_PER_YEAR;
    case "weekly":
      return amount * WEEKS_PER_YEAR;
    case "monthly":
      return amount * 12;
    case "yearly":
      return amount;
  }
}

export function SalaryConverter() {
  const [amount, setAmount] = useState("60000");
  const [period, setPeriod] = useState<Period>("yearly");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("PKR");

  const { rates, updatedAt, loading, error } = useRates(fromCurrency);
  const rate = rates?.[toCurrency];

  const num = Number(amount);
  const valid = amount.trim() !== "" && Number.isFinite(num) && num >= 0;
  const yearly = valid ? toYearly(num, period) : 0;
  const convertedYearly = rate !== undefined ? yearly * rate : null;

  return (
    <div className="rounded-sm border border-line bg-paper-raised p-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="block text-xs font-medium uppercase tracking-wide text-ink-faint">Salary amount</span>
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => /^\d*\.?\d*$/.test(e.target.value) && setAmount(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 font-mono tabular text-ink outline-none focus-visible:border-emerald"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-medium uppercase tracking-wide text-ink-faint">Pay period</span>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as Period)}
            className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none focus-visible:border-emerald"
          >
            <option value="hourly">Hourly</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </label>

        <CurrencySelect id="salary-from" label="Salary currency" value={fromCurrency} onChange={setFromCurrency} />
        <CurrencySelect id="salary-to" label="Convert to" value={toCurrency} onChange={setToCurrency} />
      </div>

      <div className="mt-6 border-t border-line pt-6">
        {error ? (
          <p className="text-sm text-rust">{error}</p>
        ) : convertedYearly !== null ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Equivalent label="Hourly" value={convertedYearly / (HOURS_PER_WEEK * WEEKS_PER_YEAR)} currency={toCurrency} />
            <Equivalent label="Monthly" value={convertedYearly / 12} currency={toCurrency} />
            <Equivalent label="Yearly" value={convertedYearly} currency={toCurrency} />
          </div>
        ) : (
          <p className="text-sm text-ink-faint">{loading ? "Calculating…" : "—"}</p>
        )}
        {updatedAt && !error && (
          <p className="mt-3 text-xs text-ink-faint">Rate updated {formatRelativeTime(updatedAt)}</p>
        )}
      </div>

      <p className="mt-4 text-xs text-ink-faint">
        Equivalents assume a {HOURS_PER_WEEK}-hour work week and {WEEKS_PER_YEAR} paid weeks
        per year. Adjust for your own working pattern if it differs.
      </p>
      <RateDisclaimer className="mt-2" />
    </div>
  );
}

function Equivalent({ label, value, currency }: { label: string; value: number; currency: string }) {
  return (
    <div className="rounded-sm bg-emerald-tint px-4 py-4">
      <p className="text-xs uppercase tracking-wide text-emerald-strong">{label}</p>
      <p className="mt-1 font-mono text-lg tabular text-emerald-strong">
        {formatAmount(value, currency)} {currency}
      </p>
    </div>
  );
}

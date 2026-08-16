"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRelativeTime } from "@/lib/currency/format";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

export function TravelMoneyCalculator() {
  const [days, setDays] = useState("7");
  const [dailyBudget, setDailyBudget] = useState("100");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  const { rates, updatedAt, loading, error } = useRates(fromCurrency);
  const rate = rates?.[toCurrency];

  const numDays = Number(days);
  const numBudget = Number(dailyBudget);
  const valid =
    days.trim() !== "" && dailyBudget.trim() !== "" && Number.isFinite(numDays) && Number.isFinite(numBudget) && numDays >= 0 && numBudget >= 0;

  const totalSource = valid ? numDays * numBudget : 0;
  const totalTarget = rate !== undefined ? totalSource * rate : null;

  return (
    <div className="rounded-sm border border-line bg-paper-raised p-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="block text-xs font-medium uppercase tracking-wide text-ink-faint">Trip duration (days)</span>
          <input
            type="text"
            inputMode="numeric"
            value={days}
            onChange={(e) => /^\d*$/.test(e.target.value) && setDays(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 font-mono tabular text-ink outline-none focus-visible:border-emerald"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-medium uppercase tracking-wide text-ink-faint">Daily budget</span>
          <input
            type="text"
            inputMode="decimal"
            value={dailyBudget}
            onChange={(e) => /^\d*\.?\d*$/.test(e.target.value) && setDailyBudget(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 font-mono tabular text-ink outline-none focus-visible:border-emerald"
          />
        </label>

        <CurrencySelect id="travel-from" label="Budget currency" value={fromCurrency} onChange={setFromCurrency} />
        <CurrencySelect id="travel-to" label="Destination currency" value={toCurrency} onChange={setToCurrency} />
      </div>

      <div className="mt-6 rounded-sm bg-emerald-tint px-4 py-4">
        <p className="text-xs uppercase tracking-wide text-emerald-strong">Estimated total trip cost</p>
        {error ? (
          <p className="mt-1 text-sm text-rust">{error}</p>
        ) : totalTarget !== null ? (
          <>
            <p className="mt-1 font-mono text-2xl tabular text-emerald-strong">
              ≈ {formatAmount(totalTarget, toCurrency)} {toCurrency}
            </p>
            <p className="mt-1 font-mono text-sm tabular text-ink-muted">
              {formatAmount(totalSource, fromCurrency)} {fromCurrency} total
            </p>
          </>
        ) : (
          <p className="mt-1 text-sm text-ink-faint">{loading ? "Calculating…" : "—"}</p>
        )}
        {updatedAt && !error && (
          <p className="mt-1 text-xs text-ink-faint">Rate updated {formatRelativeTime(updatedAt)}</p>
        )}
      </div>

      <p className="mt-4 text-xs text-ink-faint">
        This estimate covers your daily budget only — it doesn&rsquo;t include flights,
        accommodation booked in advance, or card/ATM fees.
      </p>
      <RateDisclaimer className="mt-2" />
    </div>
  );
}

"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRelativeTime } from "@/lib/currency/format";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

export function ShoppingCalculator() {
  const [price, setPrice] = useState("49.99");
  const [feePct, setFeePct] = useState("0");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("PKR");

  const { rates, updatedAt, loading, error } = useRates(fromCurrency);
  const rate = rates?.[toCurrency];

  const numPrice = Number(price);
  const numFee = Number(feePct);
  const valid = price.trim() !== "" && Number.isFinite(numPrice) && numPrice >= 0;

  const priceWithFee = valid ? numPrice * (1 + (Number.isFinite(numFee) ? numFee : 0) / 100) : 0;
  const converted = rate !== undefined ? priceWithFee * rate : null;

  return (
    <div className="rounded-sm border border-line bg-paper-raised p-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="block text-xs font-medium uppercase tracking-wide text-ink-faint">Product price</span>
          <input
            type="text"
            inputMode="decimal"
            value={price}
            onChange={(e) => /^\d*\.?\d*$/.test(e.target.value) && setPrice(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 font-mono tabular text-ink outline-none focus-visible:border-emerald"
          />
        </label>

        <CurrencySelect id="shop-from" label="Listed currency" value={fromCurrency} onChange={setFromCurrency} />

        <label className="block">
          <span className="block text-xs font-medium uppercase tracking-wide text-ink-faint">
            Estimated fee (%) <span className="normal-case text-ink-faint">— optional</span>
          </span>
          <input
            type="text"
            inputMode="decimal"
            value={feePct}
            onChange={(e) => /^\d*\.?\d*$/.test(e.target.value) && setFeePct(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 font-mono tabular text-ink outline-none focus-visible:border-emerald"
          />
        </label>

        <CurrencySelect id="shop-to" label="Your currency" value={toCurrency} onChange={setToCurrency} />
      </div>

      <div className="mt-6 rounded-sm bg-emerald-tint px-4 py-4">
        <p className="text-xs uppercase tracking-wide text-emerald-strong">Estimated price</p>
        {error ? (
          <p className="mt-1 text-sm text-rust">{error}</p>
        ) : converted !== null ? (
          <p className="mt-1 font-mono text-2xl tabular text-emerald-strong">
            ≈ {formatAmount(converted, toCurrency)} {toCurrency}
          </p>
        ) : (
          <p className="mt-1 text-sm text-ink-faint">{loading ? "Calculating…" : "—"}</p>
        )}
        {updatedAt && !error && (
          <p className="mt-1 text-xs text-ink-faint">Rate updated {formatRelativeTime(updatedAt)}</p>
        )}
      </div>

      <p className="mt-4 text-xs text-ink-faint">
        The actual amount charged by your card or payment provider may differ due to their
        own conversion margin, foreign transaction fees, or customs and duties not included
        here.
      </p>
      <RateDisclaimer className="mt-2" />
    </div>
  );
}

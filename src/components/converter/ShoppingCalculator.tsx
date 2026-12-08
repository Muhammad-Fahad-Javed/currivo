"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { CopyValueButton, DecimalInput, SummaryRow, ToolField } from "@/components/tools/ToolUi";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRelativeTime } from "@/lib/currency/format";
import { calculateShoppingCost, parseNonNegative } from "@/lib/tools/calculations";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

export function ShoppingCalculator() {
  const [priceStr, setPriceStr] = useState("120.00");
  const [cardFeeStr, setCardFeeStr] = useState("2.5");
  const [dutyStr, setDutyStr] = useState("0");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("PKR");

  const { rates, updatedAt, loading, error } = useRates(fromCurrency);
  const rate = fromCurrency === toCurrency ? 1 : rates?.[toCurrency];

  const price = parseNonNegative(priceStr);
  const cardFee = parseNonNegative(cardFeeStr);
  const duty = parseNonNegative(dutyStr);

  const calc = calculateShoppingCost({
    price: price.value,
    cardFeePct: cardFee.value,
    dutyPct: duty.value,
    rate: rate ?? 0,
  });

  return (
    <div className="rounded-xl border border-border bg-bg p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ToolField label="Listed item price">
          <DecimalInput value={priceStr} onChange={setPriceStr} />
        </ToolField>

        <CurrencySelect
          id="shop-from"
          label="Listed currency"
          value={fromCurrency}
          onChange={setFromCurrency}
        />

        <ToolField label="Foreign card / FX fee (%)" hint="Often 0–3.5%">
          <DecimalInput value={cardFeeStr} onChange={setCardFeeStr} />
        </ToolField>

        <ToolField label="Estimated tax / customs duty (%)" hint="Optional">
          <DecimalInput value={dutyStr} onChange={setDutyStr} />
        </ToolField>

        <CurrencySelect
          id="shop-to"
          label="Your home currency"
          value={toCurrency}
          onChange={setToCurrency}
        />
      </div>

      <div className="mt-6 divide-y divide-border border-t border-border pt-4">
        <SummaryRow
          label="Base item price"
          value={`${formatAmount(price.value, fromCurrency)} ${fromCurrency}`}
        />
        <SummaryRow
          label={`Card / FX fee (${cardFee.value}%)`}
          value={`+ ${formatAmount(calc.cardFeeSource, fromCurrency)} ${fromCurrency}`}
        />
        <SummaryRow
          label={`Tax / customs (${duty.value}%)`}
          value={`+ ${formatAmount(calc.dutySource, fromCurrency)} ${fromCurrency}`}
        />
        <SummaryRow
          label="Total foreign charge"
          value={`${formatAmount(calc.totalSource, fromCurrency)} ${fromCurrency}`}
          strong
        />
      </div>

      <div className="dark-section mt-5 rounded-xl border border-dark-border bg-dark p-5 text-on-dark">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-muted">
              Estimated Landed Cost
            </p>
            {error ? (
              <p className="mt-1.5 text-sm text-red-400">{error}</p>
            ) : rate !== undefined && price.valid ? (
              <p className="mt-1.5 font-mono text-3xl font-semibold tabular text-on-dark">
                ≈ {formatAmount(calc.totalHome, toCurrency)} {toCurrency}
              </p>
            ) : (
              <p className="mt-1.5 text-sm text-on-dark-muted">
                {loading ? "Calculating…" : "Enter a valid item price."}
              </p>
            )}
          </div>
          {rate !== undefined && !error && price.valid && (
            <CopyValueButton text={`${formatAmount(calc.totalHome, toCurrency)} ${toCurrency}`} />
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

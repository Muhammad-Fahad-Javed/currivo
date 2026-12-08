"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { CopyValueButton, DecimalInput, SummaryRow, ToolField } from "@/components/tools/ToolUi";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRate, formatRelativeTime } from "@/lib/currency/format";
import { calculateFreelancerNet, parseNonNegative } from "@/lib/tools/calculations";
import { RateDisclaimer } from "@/components/ui/Disclaimer";
import { trackEvent } from "@/lib/analytics/track";

export function FreelancerCalculator() {
  const [grossStr, setGrossStr] = useState("1500");
  const [platformFeeStr, setPlatformFeeStr] = useState("10");
  const [fixedFeeStr, setFixedFeeStr] = useState("10");
  const [fxSpreadStr, setFxSpreadStr] = useState("1.5");
  const [incomeCurrency, setIncomeCurrency] = useState("USD");
  const [payoutCurrency, setPayoutCurrency] = useState("PKR");

  const { rates, updatedAt, loading, error } = useRates(incomeCurrency);
  const rate = incomeCurrency === payoutCurrency ? 1 : rates?.[payoutCurrency];

  const gross = parseNonNegative(grossStr);
  const platformFee = parseNonNegative(platformFeeStr);
  const fixedFee = parseNonNegative(fixedFeeStr);
  const fxSpread = parseNonNegative(fxSpreadStr);

  const calc = calculateFreelancerNet({
    gross: gross.value,
    platformFeePct: platformFee.value,
    fixedFee: fixedFee.value,
    fxSpreadPct: fxSpread.value,
    rate: rate ?? 0,
  });

  const hasInputs = gross.valid && platformFee.valid && fixedFee.valid && fxSpread.valid;

  return (
    <div className="rounded-xl border border-border bg-bg p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ToolField
          label="Gross invoice amount"
          error={!gross.valid && grossStr ? "Enter a valid non-negative number." : undefined}
        >
          <DecimalInput
            value={grossStr}
            onChange={(v) => {
              setGrossStr(v);
              trackEvent("calculator_used", { tool: "freelancer-calculator" });
            }}
          />
        </ToolField>

        <CurrencySelect
          id="income-currency"
          label="Invoice currency"
          value={incomeCurrency}
          onChange={setIncomeCurrency}
        />

        <ToolField
          label="Platform fee (%)"
          hint="0–100%"
          error={platformFee.value > 100 ? "Cannot exceed 100%." : undefined}
        >
          <DecimalInput value={platformFeeStr} onChange={setPlatformFeeStr} />
        </ToolField>

        <ToolField label={`Fixed payout / wire fee (${incomeCurrency})`}>
          <DecimalInput value={fixedFeeStr} onChange={setFixedFeeStr} />
        </ToolField>

        <ToolField label="Estimated FX spread (%)" hint="Typical 0–3%">
          <DecimalInput value={fxSpreadStr} onChange={setFxSpreadStr} />
        </ToolField>

        <CurrencySelect
          id="payout-currency"
          label="Payout currency"
          value={payoutCurrency}
          onChange={setPayoutCurrency}
        />
      </div>

      <div className="mt-6 divide-y divide-border border-t border-border pt-4">
        <SummaryRow
          label="Gross invoice"
          value={`${formatAmount(gross.value, incomeCurrency)} ${incomeCurrency}`}
        />
        <SummaryRow
          label={`Platform fee (${Math.min(platformFee.value, 100)}%)`}
          value={`− ${formatAmount(calc.platformFeeAmount, incomeCurrency)} ${incomeCurrency}`}
        />
        <SummaryRow
          label="Fixed deduction"
          value={`− ${formatAmount(fixedFee.value, incomeCurrency)} ${incomeCurrency}`}
        />
        <SummaryRow
          label="Net before conversion"
          value={`${formatAmount(calc.netSource, incomeCurrency)} ${incomeCurrency}`}
          strong
        />
      </div>

      <div className="dark-section mt-5 rounded-xl border border-dark-border bg-dark p-5 text-on-dark">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-muted">
              Estimated Net Payout
            </p>
            {error ? (
              <p className="mt-1.5 text-sm text-red-400">{error}</p>
            ) : rate !== undefined && hasInputs ? (
              <>
                <p className="mt-1.5 font-mono text-3xl font-semibold tabular text-on-dark">
                  ≈ {formatAmount(calc.estimatedPayout, payoutCurrency)} {payoutCurrency}
                </p>
                <p className="mt-2 font-mono text-xs text-on-dark-muted">
                  Effective rate: {formatRate(calc.effectiveRate)} · Mid-market:{" "}
                  {formatRate(rate)} · FX spread cost:{" "}
                  {formatAmount(calc.fxCost, payoutCurrency)} {payoutCurrency}
                </p>
              </>
            ) : (
              <p className="mt-1.5 text-sm text-on-dark-muted">
                {loading ? "Fetching exchange rate…" : "Enter valid inputs above."}
              </p>
            )}
          </div>
          {rate !== undefined && hasInputs && !error && (
            <CopyValueButton
              text={`${formatAmount(calc.estimatedPayout, payoutCurrency)} ${payoutCurrency}`}
            />
          )}
        </div>
        {updatedAt && !error && (
          <p className="mt-3 border-t border-dark-border pt-3 text-xs text-on-dark-muted">
            Mid-market benchmark updated {formatRelativeTime(updatedAt)}
          </p>
        )}
      </div>

      <RateDisclaimer className="mt-4" />
    </div>
  );
}

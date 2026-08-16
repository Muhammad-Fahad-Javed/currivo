"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatRelativeTime } from "@/lib/currency/format";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

function useNumberField(initial: string) {
  const [value, setValue] = useState(initial);
  const num = Number(value);
  const valid = value.trim() !== "" && Number.isFinite(num) && num >= 0;
  return { value, setValue, num: valid ? num : 0, valid };
}

export function FreelancerCalculator() {
  const income = useNumberField("1000");
  const platformFeePct = useNumberField("10");
  const otherFee = useNumberField("5");
  const [incomeCurrency, setIncomeCurrency] = useState("USD");
  const [payoutCurrency, setPayoutCurrency] = useState("PKR");

  const { rates, updatedAt, loading, error } = useRates(incomeCurrency);
  const rate = rates?.[payoutCurrency];

  const platformFeeAmount = income.num * (platformFeePct.num / 100);
  const netInSourceCurrency = Math.max(income.num - platformFeeAmount - otherFee.num, 0);
  const convertedAmount = rate !== undefined ? netInSourceCurrency * rate : null;

  return (
    <div className="rounded-sm border border-line bg-paper-raised p-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Gross income">
          <div className="flex gap-2">
            <input
              type="text"
              inputMode="decimal"
              value={income.value}
              onChange={(e) => /^\d*\.?\d*$/.test(e.target.value) && income.setValue(e.target.value)}
              className="w-full rounded-sm border border-line bg-paper px-3 py-2.5 font-mono tabular text-ink outline-none focus-visible:border-emerald"
            />
          </div>
        </Field>

        <CurrencySelect id="income-currency" label="Income currency" value={incomeCurrency} onChange={setIncomeCurrency} />

        <Field label="Platform fee (%)">
          <input
            type="text"
            inputMode="decimal"
            value={platformFeePct.value}
            onChange={(e) => /^\d*\.?\d*$/.test(e.target.value) && platformFeePct.setValue(e.target.value)}
            className="w-full rounded-sm border border-line bg-paper px-3 py-2.5 font-mono tabular text-ink outline-none focus-visible:border-emerald"
          />
        </Field>

        <Field label={`Other fees (${incomeCurrency})`}>
          <input
            type="text"
            inputMode="decimal"
            value={otherFee.value}
            onChange={(e) => /^\d*\.?\d*$/.test(e.target.value) && otherFee.setValue(e.target.value)}
            className="w-full rounded-sm border border-line bg-paper px-3 py-2.5 font-mono tabular text-ink outline-none focus-visible:border-emerald"
          />
        </Field>

        <CurrencySelect id="payout-currency" label="Convert to" value={payoutCurrency} onChange={setPayoutCurrency} />
      </div>

      <div className="mt-6 space-y-2 border-t border-line pt-6 font-mono text-sm tabular">
        <Row label="Gross income" value={`${formatAmount(income.num, incomeCurrency)} ${incomeCurrency}`} />
        <Row label={`Platform fee (${platformFeePct.num || 0}%)`} value={`− ${formatAmount(platformFeeAmount, incomeCurrency)} ${incomeCurrency}`} />
        <Row label="Other fees" value={`− ${formatAmount(otherFee.num, incomeCurrency)} ${incomeCurrency}`} />
        <Row label="Net amount" value={`${formatAmount(netInSourceCurrency, incomeCurrency)} ${incomeCurrency}`} strong />
      </div>

      <div className="mt-4 rounded-sm bg-emerald-tint px-4 py-4">
        <p className="text-xs uppercase tracking-wide text-emerald-strong">Estimated amount received</p>
        {error ? (
          <p className="mt-1 text-sm text-rust">{error}</p>
        ) : convertedAmount !== null ? (
          <p className="mt-1 font-mono text-2xl tabular text-emerald-strong">
            ≈ {formatAmount(convertedAmount, payoutCurrency)} {payoutCurrency}
          </p>
        ) : (
          <p className="mt-1 text-sm text-ink-faint">{loading ? "Calculating…" : "—"}</p>
        )}
        {updatedAt && !error && (
          <p className="mt-1 text-xs text-ink-faint">Rate updated {formatRelativeTime(updatedAt)}</p>
        )}
      </div>

      <p className="mt-4 text-xs text-ink-faint">
        This is an estimate for planning purposes only, not financial advice. Actual amounts
        received depend on your platform, payment provider, and bank.
      </p>
      <RateDisclaimer className="mt-2" />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium uppercase tracking-wide text-ink-faint">{label}</span>
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-center justify-between ${strong ? "text-ink font-medium" : "text-ink-muted"}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

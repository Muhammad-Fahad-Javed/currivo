"use client";

import { useState } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { CopyValueButton, DecimalInput, SummaryRow, ToolField } from "@/components/tools/ToolUi";
import { useRates } from "@/lib/currency/useRates";
import { formatAmount, formatPercent, formatRate, formatRelativeTime } from "@/lib/currency/format";
import { calculateTransferCost, parseNonNegative } from "@/lib/tools/calculations";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

export function TransferFeeCalculator() {
  const [sendStr, setSendStr] = useState("1000");
  const [feeStr, setFeeStr] = useState("15");
  const [customQuotedRate, setCustomQuotedRate] = useState<string | null>(null);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("PKR");

  const { rates, updatedAt, loading, error } = useRates(from);
  const midRate = from === to ? 1 : rates?.[to];

  const defaultQuoted = midRate ? (midRate * 0.98).toFixed(midRate < 10 ? 4 : 2) : "";
  const quotedRateStr = customQuotedRate ?? defaultQuoted;

  const send = parseNonNegative(sendStr);
  const fee = parseNonNegative(feeStr);
  const quoted = parseNonNegative(quotedRateStr);

  const calc = calculateTransferCost({
    sendAmount: send.value,
    upfrontFee: fee.value,
    midRate: midRate ?? 0,
    quotedRate: quoted.valid ? quoted.value : midRate ?? 0,
  });

  return (
    <div className="rounded-xl border border-border bg-bg p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ToolField label="Amount you want to send">
          <DecimalInput value={sendStr} onChange={setSendStr} />
        </ToolField>

        <ToolField label={`Upfront transfer fee (${from})`}>
          <DecimalInput value={feeStr} onChange={setFeeStr} />
        </ToolField>

        <CurrencySelect
          id="xfer-from"
          label="Send currency"
          value={from}
          onChange={(c) => {
            setFrom(c);
            setCustomQuotedRate(null);
          }}
        />
        <CurrencySelect
          id="xfer-to"
          label="Recipient currency"
          value={to}
          onChange={(c) => {
            setTo(c);
            setCustomQuotedRate(null);
          }}
        />

        <ToolField
          label={`Provider's quoted rate (1 ${from} = ? ${to})`}
          hint={midRate ? `Mid-market: ${formatRate(midRate)}` : undefined}
        >
          <DecimalInput value={quotedRateStr} onChange={setCustomQuotedRate} />
        </ToolField>
      </div>

      {error && <p className="mt-5 text-sm text-negative">{error}</p>}

      {!error && midRate !== undefined && (
        <>
          <div className="mt-6 divide-y divide-border border-t border-border pt-4">
            <SummaryRow
              label="Mid-market benchmark payout (no fee/spread)"
              value={`${formatAmount(calc.midMarketRecipient, to)} ${to}`}
            />
            <SummaryRow
              label="Amount converted after upfront fee"
              value={`${formatAmount(calc.netSent, from)} ${from}`}
            />
            <SummaryRow
              label="Hidden exchange-rate markup"
              value={`${calc.hiddenSpreadPct.toFixed(2)}%`}
            />
            <SummaryRow
              label="Total cost vs. mid-market"
              value={`${formatAmount(calc.totalLossRecipient, to)} ${to} (${formatPercent(calc.totalCostPct)})`}
              strong
            />
          </div>

          <div className="dark-section mt-5 rounded-xl border border-dark-border bg-dark p-5 text-on-dark">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-muted">
                  Estimated Recipient Payout
                </p>
                <p className="mt-1.5 font-mono text-3xl font-semibold tabular text-on-dark">
                  {formatAmount(calc.deliveredRecipient, to)} {to}
                </p>
              </div>
              <CopyValueButton text={`${formatAmount(calc.deliveredRecipient, to)} ${to}`} />
            </div>
            {updatedAt && (
              <p className="mt-3 border-t border-dark-border pt-3 text-xs text-on-dark-muted">
                Mid-market benchmark updated {formatRelativeTime(updatedAt)}
              </p>
            )}
          </div>
        </>
      )}

      {loading && !midRate && <p className="mt-5 text-sm text-ink-subtle">Loading benchmark rate…</p>}
      <RateDisclaimer className="mt-4" />
    </div>
  );
}

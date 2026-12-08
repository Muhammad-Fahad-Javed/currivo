"use client";

import { useMemo, useState } from "react";
import {
  CRYPTO_JURISDICTIONS,
  calculateCryptoTax,
  type CryptoTaxJurisdictionId,
} from "@/lib/tools/calculations";

const CRYPTO_ASSETS = [
  { code: "BTC", name: "Bitcoin" },
  { code: "ETH", name: "Ethereum" },
  { code: "SOL", name: "Solana" },
  { code: "USDC", name: "USD Coin" },
  { code: "BNB", name: "BNB" },
  { code: "XRP", name: "XRP" },
  { code: "OTHER", name: "Other Crypto Asset" },
];

const US_LONG_TERM_RATES = [0, 15, 20];
const UK_CGT_RATES = [
  { label: "Basic rate (18%)", value: 18 },
  { label: "Higher / Additional rate (24%)", value: 24 },
];

function fmtMoney(n: number, symbol: string): string {
  const abs = Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return n < 0 ? `−${symbol}${abs}` : `${symbol}${abs}`;
}

export function CryptoTaxCalculator() {
  const [jurisdiction, setJurisdiction] = useState<CryptoTaxJurisdictionId>("US");
  const [asset, setAsset] = useState("BTC");
  const [purchasePrice, setPurchasePrice] = useState("60000");
  const [salePrice, setSalePrice] = useState("75000");
  const [quantity, setQuantity] = useState("1");
  const [purchaseFee, setPurchaseFee] = useState("50");
  const [saleFee, setSaleFee] = useState("50");
  const [acquisitionDate, setAcquisitionDate] = useState("2024-01-15");
  const [disposalDate, setDisposalDate] = useState("2025-06-20");
  const [marginalRate, setMarginalRate] = useState("22");
  const [usLongTermRate, setUsLongTermRate] = useState(15);

  const info = CRYPTO_JURISDICTIONS[jurisdiction];

  function handleJurisdictionChange(next: CryptoTaxJurisdictionId) {
    setJurisdiction(next);
    setMarginalRate(String(CRYPTO_JURISDICTIONS[next].defaultShortRatePct));
  }

  const result = useMemo(
    () =>
      calculateCryptoTax({
        jurisdiction,
        purchasePricePerUnit: Number(purchasePrice) || 0,
        salePricePerUnit: Number(salePrice) || 0,
        quantity: Number(quantity) || 0,
        purchaseFee: Number(purchaseFee) || 0,
        saleFee: Number(saleFee) || 0,
        acquisitionDate,
        disposalDate,
        marginalRatePct: Number(marginalRate) || 0,
        longTermRatePct: usLongTermRate,
      }),
    [
      jurisdiction,
      purchasePrice,
      salePrice,
      quantity,
      purchaseFee,
      saleFee,
      acquisitionDate,
      disposalDate,
      marginalRate,
      usLongTermRate,
    ]
  );

  const sym = info.symbol;
  const isGain = result.capitalGainOrLoss >= 0;

  return (
    <div className="space-y-6">
      {/* Scope & Jurisdiction Notice */}
      <div className="rounded-md border border-border bg-surface p-4 text-xs leading-relaxed text-ink-secondary">
        <p className="font-medium text-ink">
          Supported Jurisdictions: United States (IRS), United Kingdom (HMRC), Canada (CRA),
          Australia (ATO), and Germany (§ 23 EStG)
        </p>
        <p className="mt-1">
          Showing rules for{" "}
          <span className="font-medium text-ink">
            {info.name} — {info.authority} (Tax Year {info.taxYear})
          </span>
          . If your country is not listed, do not apply another jurisdiction&rsquo;s rules; consult
          a qualified tax professional.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        {/* Left: Transaction & Jurisdiction Inputs */}
        <div className="rounded-md border border-border bg-surface-elevated p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-ink">Transaction &amp; Jurisdiction</h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="crypto-jurisdiction"
                className="block text-xs font-medium text-ink-secondary"
              >
                Country / Tax Jurisdiction
              </label>
              <select
                id="crypto-jurisdiction"
                value={jurisdiction}
                onChange={(e) => handleJurisdictionChange(e.target.value as CryptoTaxJurisdictionId)}
                className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-ink"
              >
                {Object.values(CRYPTO_JURISDICTIONS).map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.name} ({j.currency} · {j.authority})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="crypto-asset"
                className="block text-xs font-medium text-ink-secondary"
              >
                Cryptocurrency
              </label>
              <select
                id="crypto-asset"
                value={asset}
                onChange={(e) => setAsset(e.target.value)}
                className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-ink"
              >
                {CRYPTO_ASSETS.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.code} — {a.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="crypto-buy-price"
                className="block text-xs font-medium text-ink-secondary"
              >
                Purchase price per unit ({info.currency})
              </label>
              <input
                id="crypto-buy-price"
                type="number"
                min="0"
                step="any"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 font-mono text-sm tabular text-ink outline-none focus:border-ink"
              />
            </div>

            <div>
              <label
                htmlFor="crypto-sell-price"
                className="block text-xs font-medium text-ink-secondary"
              >
                Sale price per unit ({info.currency})
              </label>
              <input
                id="crypto-sell-price"
                type="number"
                min="0"
                step="any"
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 font-mono text-sm tabular text-ink outline-none focus:border-ink"
              />
            </div>

            <div>
              <label
                htmlFor="crypto-qty"
                className="block text-xs font-medium text-ink-secondary"
              >
                Quantity sold ({asset})
              </label>
              <input
                id="crypto-qty"
                type="number"
                min="0"
                step="any"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 font-mono text-sm tabular text-ink outline-none focus:border-ink"
              />
            </div>

            <div>
              <label
                htmlFor="crypto-buy-fee"
                className="block text-xs font-medium text-ink-secondary"
              >
                Purchase fee ({info.currency})
              </label>
              <input
                id="crypto-buy-fee"
                type="number"
                min="0"
                step="any"
                value={purchaseFee}
                onChange={(e) => setPurchaseFee(e.target.value)}
                className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 font-mono text-sm tabular text-ink outline-none focus:border-ink"
              />
            </div>

            <div>
              <label
                htmlFor="crypto-sell-fee"
                className="block text-xs font-medium text-ink-secondary"
              >
                Sale / disposal fee ({info.currency})
              </label>
              <input
                id="crypto-sell-fee"
                type="number"
                min="0"
                step="any"
                value={saleFee}
                onChange={(e) => setSaleFee(e.target.value)}
                className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 font-mono text-sm tabular text-ink outline-none focus:border-ink"
              />
            </div>

            <div>
              <label
                htmlFor="crypto-acq-date"
                className="block text-xs font-medium text-ink-secondary"
              >
                Acquisition date
              </label>
              <input
                id="crypto-acq-date"
                type="date"
                value={acquisitionDate}
                onChange={(e) => setAcquisitionDate(e.target.value)}
                className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 font-mono text-sm text-ink outline-none focus:border-ink"
              />
            </div>

            <div>
              <label
                htmlFor="crypto-disp-date"
                className="block text-xs font-medium text-ink-secondary"
              >
                Disposal date
              </label>
              <input
                id="crypto-disp-date"
                type="date"
                value={disposalDate}
                onChange={(e) => setDisposalDate(e.target.value)}
                className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 font-mono text-sm text-ink outline-none focus:border-ink"
              />
            </div>

            {/* Jurisdiction-specific rate selector */}
            {jurisdiction === "UK" ? (
              <div>
                <label
                  htmlFor="crypto-uk-rate"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  HMRC CGT rate band
                </label>
                <select
                  id="crypto-uk-rate"
                  value={marginalRate}
                  onChange={(e) => setMarginalRate(e.target.value)}
                  className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-ink"
                >
                  {UK_CGT_RATES.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="crypto-marginal-rate"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  {jurisdiction === "US"
                    ? "Short-term ordinary rate (%)"
                    : "Estimated marginal tax rate (%)"}
                </label>
                <input
                  id="crypto-marginal-rate"
                  type="number"
                  min="0"
                  max="60"
                  step="0.5"
                  value={marginalRate}
                  onChange={(e) => setMarginalRate(e.target.value)}
                  className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 font-mono text-sm tabular text-ink outline-none focus:border-ink"
                />
              </div>
            )}

            {jurisdiction === "US" && (
              <div>
                <label
                  htmlFor="crypto-us-ltcg"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Long-term federal CGT bracket
                </label>
                <select
                  id="crypto-us-ltcg"
                  value={usLongTermRate}
                  onChange={(e) => setUsLongTermRate(Number(e.target.value))}
                  className="mt-1.5 w-full rounded border border-border bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-ink"
                >
                  {US_LONG_TERM_RATES.map((r) => (
                    <option key={r} value={r}>
                      {r}% Federal LTCG
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Right: Indicative Calculation Breakdown */}
        <div className="space-y-4">
          <div className="rounded-md border border-border bg-surface-elevated p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <p className="text-xs font-medium text-ink-secondary">
                  {info.name} ({info.authority} · {info.taxYear})
                </p>
                <h2 className="mt-0.5 text-base font-semibold text-ink">
                  Estimated Tax Summary
                </h2>
              </div>
              <span className="rounded border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink">
                {result.holdingDays} days held
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="rounded border border-border bg-bg p-3.5">
                <p className="text-xs text-ink-secondary">Capital gain / loss</p>
                <p
                  className={`mt-1 font-mono text-xl font-semibold tabular ${
                    isGain ? "text-positive" : "text-negative"
                  }`}
                >
                  {fmtMoney(result.capitalGainOrLoss, sym)}
                </p>
              </div>

              <div className="rounded border border-border bg-bg p-3.5">
                <p className="text-xs text-ink-secondary">Estimated tax</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular text-ink">
                  {fmtMoney(result.estimatedTax, sym)}
                </p>
              </div>
            </div>

            <dl className="mt-5 divide-y divide-border text-sm">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-ink-secondary">Total cost basis (buy + fee)</dt>
                <dd className="font-mono font-medium tabular text-ink">
                  {fmtMoney(result.totalCostBasis, sym)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-ink-secondary">Net disposal proceeds (sale − fee)</dt>
                <dd className="font-mono font-medium tabular text-ink">
                  {fmtMoney(result.netProceeds, sym)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-ink-secondary">Exemption / discount applied</dt>
                <dd className="font-mono font-medium tabular text-ink">
                  {fmtMoney(result.exemptionOrDiscountApplied, sym)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-ink-secondary">Estimated taxable gain</dt>
                <dd className="font-mono font-medium tabular text-ink">
                  {fmtMoney(result.taxableGain, sym)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-ink-secondary">Applied tax rate</dt>
                <dd className="font-mono font-medium tabular text-ink">
                  {result.effectiveTaxRatePct}%
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="font-medium text-ink">Net proceeds after estimated tax</dt>
                <dd className="font-mono font-semibold tabular text-ink">
                  {fmtMoney(result.netAfterTaxProceeds, sym)}
                </dd>
              </div>
            </dl>

            <div className="mt-4 rounded border border-border bg-surface p-3 text-xs leading-relaxed text-ink-secondary">
              <p className="font-medium text-ink">Applied rule &amp; assumptions</p>
              <p className="mt-1">{result.ruleApplied}</p>
              <p className="mt-1.5 text-ink-subtle">{info.summary}</p>
            </div>
          </div>

          {/* Mandatory Non-Official Tax Disclaimer */}
          <p className="rounded-md border border-border bg-surface p-3.5 text-xs leading-relaxed text-ink-secondary">
            <strong className="font-medium text-ink">Estimate only — not tax advice:</strong> This
            calculator models a single disposal without accounting for prior-year loss
            carryforwards, wash-sale / bed-and-breakfast matching rules, staking/airdrop income, or
            state/local surcharges. Always verify your tax obligations with a qualified tax
            professional.
          </p>
        </div>
      </div>
    </div>
  );
}

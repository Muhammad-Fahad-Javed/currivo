import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { RateDisclaimer } from "@/components/ui/Disclaimer";
import { getLatestRates } from "@/lib/currency/api";
import { currencyList } from "@/lib/currency/currencies";
import { formatRate, formatRelativeTime } from "@/lib/currency/format";
import { pairSlug } from "@/lib/currency/pairs";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Live Exchange Rates",
  description: "Current indicative exchange rates for major world currencies against the US Dollar.",
  alternates: { canonical: "/rates" },
};

export default async function RatesPage() {
  const result = await getLatestRates("USD");

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">Live data</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Exchange rates
        </h1>
        <p className="mt-3 text-ink-muted leading-relaxed">
          Indicative mid-market rates for major currencies, quoted against 1 US Dollar.
        </p>
      </div>

      {result.ok ? (
        <>
          <p className="mt-6 text-sm text-ink-faint">
            Updated {formatRelativeTime(result.data.updatedAt)} · source: {result.data.source}
          </p>
          <div className="mt-6 overflow-hidden rounded-sm border border-line">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line bg-paper-raised text-left text-xs uppercase tracking-wide text-ink-faint">
                  <th className="px-4 py-3 font-medium">Currency</th>
                  <th className="px-4 py-3 font-medium text-right">Rate (1 USD =)</th>
                  <th className="px-4 py-3 font-medium text-right">View pair</th>
                </tr>
              </thead>
              <tbody>
                {currencyList
                  .filter((c) => c.code !== "USD")
                  .map((c) => {
                    const rate = result.data.rates[c.code];
                    return (
                      <tr key={c.code} className="border-b border-line/70 last:border-0 odd:bg-paper-raised/40">
                        <td className="px-4 py-3">
                          <span className="mr-2" aria-hidden="true">{c.flag}</span>
                          <span className="font-mono text-ink">{c.code}</span>{" "}
                          <span className="text-ink-muted">{c.name}</span>
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular text-ink">
                          {rate !== undefined ? formatRate(rate) : "—"}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Link href={`/${pairSlug("USD", c.code)}`} className="text-emerald-strong hover:underline">
                            USD → {c.code}
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p role="alert" className="mt-6 rounded-sm border border-rust/30 bg-rust/5 px-4 py-3 text-sm text-rust">
          {result.error} Please try refreshing the page in a moment.
        </p>
      )}

      <RateDisclaimer className="mt-6" />
    </Container>
  );
}

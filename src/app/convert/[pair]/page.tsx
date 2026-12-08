import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConverterCard } from "@/components/converter/ConverterCard";
import { HistoricalRatesExplorer } from "@/components/converter/HistoricalRatesExplorer";
import { RateDisclaimer } from "@/components/ui/Disclaimer";
import { AdSlot } from "@/components/ads/AdSlot";
import { parsePairSlug, relatedPairs, pairSlug, staticPairSlugs } from "@/lib/currency/pairs";
import { getCurrency } from "@/lib/currency/currencies";
import { getPairRate, isHistoricalSupported } from "@/lib/currency/api";
import { formatAmount, formatRate, formatRelativeTime } from "@/lib/currency/format";
import { absoluteUrl } from "@/lib/config";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ pair: string }>;
}

const TABLE_AMOUNTS = [1, 5, 10, 25, 50, 100, 250, 500, 1000, 5000];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { pair: slug } = await params;
  const resolved = parsePairSlug(slug);
  if (!resolved) return {};

  const { base, quote } = resolved;
  const baseCurrency = getCurrency(base);
  const quoteCurrency = getCurrency(quote);
  const isCurated = staticPairSlugs.includes(resolved.slug);
  const title = `${base} to ${quote} Converter — ${baseCurrency?.name || base} to ${quoteCurrency?.name || quote}`;
  const description = `Convert ${baseCurrency?.name || base} (${base}) to ${quoteCurrency?.name || quote} (${quote}) at today's indicative mid-market exchange rate, with conversion tables and fee guidance.`;

  return {
    title,
    description,
    alternates: { canonical: `/convert/${resolved.slug}` },
    robots: isCurated ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title: `${title} | Currivo Exchange`,
      description,
      url: absoluteUrl(`/convert/${resolved.slug}`),
    },
  };
}

export default async function ConvertPairPage({ params }: PageProps) {
  const { pair: slug } = await params;
  const resolved = parsePairSlug(slug);
  if (!resolved) notFound();

  const { base, quote, content } = resolved;
  const baseCurrency = getCurrency(base);
  const quoteCurrency = getCurrency(quote);
  const [result, reverseResult] = await Promise.all([
    getPairRate(base, quote),
    getPairRate(quote, base),
  ]);
  const related = relatedPairs(base, quote);
  const hasHistory = isHistoricalSupported(base, quote);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Exchange Rates", item: absoluteUrl("/rates") },
      {
        "@type": "ListItem",
        position: 3,
        name: `${base} to ${quote}`,
        item: absoluteUrl(`/convert/${resolved.slug}`),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="dark-section border-b border-dark-border bg-dark py-10 text-on-dark sm:py-14">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs text-on-dark-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-on-dark">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/rates" className="hover:text-on-dark">
                  Rates
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-on-dark">
                {base} to {quote}
              </li>
            </ol>
          </nav>

          <h1 className="heading-hero mt-4 text-on-dark">
            {base} to {quote} Currency Converter
          </h1>
          <p className="mt-2 text-base text-on-dark-muted">
            {baseCurrency?.flag} {baseCurrency?.name} ({base}) to {quoteCurrency?.flag}{" "}
            {quoteCurrency?.name} ({quote})
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-on-dark-muted sm:text-base">
            {content?.intro ??
              `Convert ${baseCurrency?.name || base} to ${quoteCurrency?.name || quote} using Currivo Exchange's indicative mid-market rate, refreshed from our third-party provider.`}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <ConverterCard initialFrom={base} initialTo={quote} initialAmount={100} elevated />
              {result.ok ? (
                <p className="mt-3 font-mono text-xs tabular text-on-dark-muted">
                  1 {base} = {formatRate(result.data.rate)} {quote} · Updated{" "}
                  {formatRelativeTime(result.data.updatedAt)} · Source: {result.data.source}
                </p>
              ) : (
                <p className="mt-3 text-sm text-red-400">{result.error}</p>
              )}
            </div>

            <aside className="rounded-xl border border-dark-border bg-dark-card p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-2xl text-on-dark">Conversion table</h2>
                <Link
                  href={`/convert/${pairSlug(quote, base)}`}
                  className="font-mono text-xs text-on-dark-muted underline underline-offset-4 hover:text-on-dark"
                >
                  Flip {quote}→{base}
                </Link>
              </div>
              {result.ok ? (
                <table className="mt-4 w-full text-sm">
                  <thead>
                    <tr className="border-b border-dark-border text-left text-[11px] uppercase tracking-[0.14em] text-on-dark-muted">
                      <th className="pb-2.5 font-medium">{base}</th>
                      <th className="pb-2.5 text-right font-medium">{quote}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-border/70 font-mono tabular">
                    {TABLE_AMOUNTS.map((amt) => (
                      <tr key={amt}>
                        <td className="py-2 text-on-dark-muted">{formatAmount(amt, base)}</td>
                        <td className="py-2 text-right text-on-dark">
                          {formatAmount(amt * result.data.rate, quote)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="mt-4 text-sm text-on-dark-muted">Rate data temporarily unavailable.</p>
              )}
              <RateDisclaimer className="mt-4" dark />
            </aside>
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        {hasHistory && (
          <section className="mb-14">
            <SectionHeading
              eyebrow="Historical Series"
              title={`${base} to ${quote} historical trend`}
              description="European Central Bank daily reference series across 7D, 1M, 3M, 6M, and 1Y windows."
            />
            <div className="mt-6">
              <HistoricalRatesExplorer initialBase={base} initialQuote={quote} />
            </div>
          </section>
        )}

        <AdSlot id="pair-mid" className="my-10" />

        {/* Currency Information Cards */}
        <section className="grid grid-cols-1 gap-6 border-t border-border pt-12 md:grid-cols-2">
          {[baseCurrency, quoteCurrency].map(
            (cur, i) =>
              cur && (
                <div key={cur.code} className="rounded-xl border border-border bg-surface p-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-subtle">
                    {i === 0 ? "Base Currency" : "Quote Currency"}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-ink">
                    <span aria-hidden="true" className="mr-2">
                      {cur.flag}
                    </span>
                    {cur.name} ({cur.code})
                  </h2>
                  <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-4 text-xs">
                    <div>
                      <dt className="text-ink-subtle">Symbol</dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium text-ink">
                        {cur.symbol}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-subtle">Country / Area</dt>
                      <dd className="mt-0.5 font-medium text-ink">{cur.country}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-subtle">Decimals</dt>
                      <dd className="mt-0.5 font-mono font-medium text-ink">{cur.decimals}</dd>
                    </div>
                  </dl>
                </div>
              )
          )}
        </section>

        {/* Reverse + Examples */}
        <section className="mt-12 grid grid-cols-1 gap-8 border-t border-border pt-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              title={`Reverse rate: ${quote} to ${base}`}
              description={`Convert back from ${quoteCurrency?.name || quote} to ${baseCurrency?.name || base}.`}
            />
            {reverseResult.ok ? (
              <p className="mt-4 font-mono text-base font-medium tabular text-ink">
                1 {quote} = {formatRate(reverseResult.data.rate)} {base}
              </p>
            ) : (
              <p className="mt-4 text-sm text-negative">{reverseResult.error}</p>
            )}
            <Link
              href={`/convert/${pairSlug(quote, base)}`}
              className="mt-4 inline-flex text-sm font-medium text-ink underline underline-offset-4"
            >
              Open {quote} to {base} converter →
            </Link>
          </div>

          <div>
            <SectionHeading title={`How to convert ${base} to ${quote}`} />
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              {content?.howTo ??
                `Multiply your ${base} amount by the indicative mid-market rate to estimate ${quote}. Compare net payouts when using a bank, card, or remittance provider, since retail spreads and transfer fees vary.`}
            </p>
            {result.ok && (
              <div className="mt-4 rounded-lg border border-border bg-surface p-4 font-mono text-xs text-ink-secondary">
                Example: 250 {base} × {formatRate(result.data.rate)} ={" "}
                <span className="font-semibold text-ink">
                  {formatAmount(250 * result.data.rate, quote)} {quote}
                </span>{" "}
                (mid-market benchmark)
              </div>
            )}
          </div>
        </section>

        {/* Drivers */}
        <section className="mt-12 border-t border-border pt-12">
          <SectionHeading title={`What drives ${base}/${quote} movement`} />
          <ul className="mt-5 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2">
            {(
              content?.factors ?? [
                "Central bank interest rate policies in both economies",
                "Inflation expectations and purchasing-power differentials",
                "Trade balances, remittances, and cross-border capital flows",
                "Global risk appetite and liquidity conditions",
              ]
            ).map((f) => (
              <li
                key={f}
                className="flex gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-ink-secondary"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        {content?.faq && content.faq.length > 0 && (
          <section className="mt-12 border-t border-border pt-12">
            <SectionHeading title="Frequently asked questions" />
            <div className="mt-6 max-w-3xl divide-y divide-border border-y border-border">
              {content.faq.map((f) => (
                <details key={f.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-ink">
                    <span>{f.question}</span>
                    <span className="text-ink-subtle transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related pairs & Tools */}
        <section className="mt-12 border-t border-border pt-12">
          <SectionHeading title="Related conversions & tools" />
          <div className="mt-5 flex flex-wrap gap-2.5">
            {related.map((p) => (
              <Link
                key={`${p.base}-${p.quote}`}
                href={`/convert/${pairSlug(p.base, p.quote)}`}
                className="rounded-md border border-border bg-surface px-4 py-2 text-sm text-ink transition-colors hover:border-ink hover:bg-dark hover:text-on-dark"
              >
                {p.base} to {p.quote}
              </Link>
            ))}
            <Link
              href="/tools/transfer-fee-calculator"
              className="rounded-md border border-border bg-bg px-4 py-2 text-sm text-ink-secondary transition-colors hover:border-ink hover:text-ink"
            >
              Transfer Fee Calculator →
            </Link>
            <Link
              href="/tools/freelancer-calculator"
              className="rounded-md border border-border bg-bg px-4 py-2 text-sm text-ink-secondary transition-colors hover:border-ink hover:text-ink"
            >
              Freelancer Calculator →
            </Link>
            <Link
              href="/rates"
              className="rounded-md border border-border bg-bg px-4 py-2 text-sm text-ink-secondary transition-colors hover:border-ink hover:text-ink"
            >
              All 36 Exchange Rates →
            </Link>
          </div>
        </section>
      </Container>
    </>
  );
}

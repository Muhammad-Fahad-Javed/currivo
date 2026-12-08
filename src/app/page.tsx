import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroInteractiveSection } from "@/components/home/HeroInteractiveSection";
import { PopularConversionsCarousel } from "@/components/home/PopularConversionsCarousel";
import { HistoricalRatesExplorer } from "@/components/converter/HistoricalRatesExplorer";
import { StaggeredArticleTrio, StaggeredHighlights } from "@/components/ui/StaggeredCards";
import { AdSlot } from "@/components/ads/AdSlot";
import { getLatestRates, getPairSnapshots } from "@/lib/currency/api";
import { currencyList, getCurrency } from "@/lib/currency/currencies";
import { formatRate, formatRelativeTime } from "@/lib/currency/format";
import { pairSlug } from "@/lib/currency/pairs";
import { siteConfig } from "@/lib/config";
import { getPublishedArticles, getPublishedFaqs, readCmsStore } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const OVERVIEW_CODES = ["PKR", "BRL", "EUR", "GBP", "AED", "SAR", "INR", "CAD", "JPY", "AUD"];

export default async function HomePage() {
  const store = readCmsStore();
  const { categories, homepage, homepagePairs, settings } = store;
  const publishedArticles = getPublishedArticles();
  const faqs = getPublishedFaqs();

  const [pairSnapshots, usdRates] = await Promise.all([
    getPairSnapshots(homepagePairs),
    getLatestRates("USD"),
  ]);

  const categoryMap = Object.fromEntries(categories.map((c) => [c.slug, c.name]));
  const trioArticles = publishedArticles.slice(1, 4);

  return (
    <>
      {/* 1. Hero with 3D Rotating Earth and Original Converter */}
      <HeroInteractiveSection
        defaultFrom={settings.defaultBaseCurrency || "USD"}
        defaultTo={settings.defaultQuoteCurrency || "PKR"}
        homepage={homepage}
      />

      {/* 2. Platform Highlights — Staggered 3-Card Showcase */}
      <section className="border-b border-border bg-surface-elevated py-14 sm:py-16">
        <Container>
          <StaggeredHighlights />
        </Container>
      </section>

      {/* 3. Popular Currency Conversions — Interactive Carousel */}
      <section className="border-b border-border bg-bg py-14 sm:py-18">
        <Container>
          <PopularConversionsCarousel
            items={pairSnapshots.map((snap) => {
              const baseCur = getCurrency(snap.base);
              const quoteCur = getCurrency(snap.quote);
              return {
                slug: pairSlug(snap.base, snap.quote),
                base: snap.base,
                quote: snap.quote,
                baseFlag: baseCur?.flag || "",
                quoteFlag: quoteCur?.flag || "",
                rate: snap.rate,
                change7dPct: snap.change7dPct,
                updatedAt: snap.updatedAt,
              };
            })}
            trustStatement={store.homepage.trustStatement}
          />
        </Container>
      </section>

      {/* 4. Exchange-Rate Overview */}
      <section className="border-b border-border bg-bg py-14 sm:py-18">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.64fr_0.36fr] lg:items-start">
            {/* Left elevated framed table */}
            {usdRates.ok ? (
              <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface-elevated p-2 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.18)] sm:p-3">
                <div className="overflow-x-auto rounded-lg border border-border">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-border bg-surface text-left text-xs font-medium text-ink-secondary">
                        <th className="px-4 py-3">Currency</th>
                        <th className="hidden px-4 py-3 sm:table-cell">Country / Region</th>
                        <th className="px-4 py-3 text-right">1 USD =</th>
                        <th className="hidden px-4 py-3 text-right md:table-cell">
                          Inverse (1 unit)
                        </th>
                        <th className="px-4 py-3 text-right">Converter</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-surface-elevated">
                      {OVERVIEW_CODES.map((code) => {
                        const cur = currencyList.find((c) => c.code === code);
                        const rate = usdRates.data.rates[code];
                        const inv = rate && rate > 0 ? 1 / rate : null;
                        if (!cur) return null;
                        return (
                          <tr key={code} className="transition-colors hover:bg-bg">
                            <td className="px-4 py-3">
                              <span aria-hidden="true" className="mr-2">
                                {cur.flag}
                              </span>
                              <span className="font-mono font-medium text-ink">{cur.code}</span>{" "}
                              <span className="text-ink-secondary">{cur.name}</span>
                            </td>
                            <td className="hidden px-4 py-3 text-xs text-ink-secondary sm:table-cell">
                              {cur.country}
                            </td>
                            <td className="px-4 py-3 text-right font-mono font-medium tabular text-ink">
                              {rate !== undefined ? formatRate(rate) : "—"}
                            </td>
                            <td className="hidden px-4 py-3 text-right font-mono text-xs tabular text-ink-secondary md:table-cell">
                              {inv !== null ? `${formatRate(inv)} USD` : "—"}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <Link
                                href={`/convert/${pairSlug("USD", cur.code)}`}
                                className="font-mono text-xs font-medium text-ink underline underline-offset-4 hover:text-ink-secondary"
                              >
                                USD → {cur.code}
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <p className="text-sm text-negative">{usdRates.error}</p>
            )}

            {/* Right editorial column */}
            <div className="flex flex-col justify-between">
              <div>
                <h2 className="heading-section text-ink">
                  Every rate against the dollar
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                  Current indicative rates against 1 US Dollar, inverse parity, and direct links to
                  pair pages.
                </p>
                <Link
                  href="/rates"
                  className="mt-6 inline-flex items-center justify-center rounded-md bg-[#111111] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black"
                >
                  Open full directory
                </Link>
              </div>

              {usdRates.ok && (
                <div className="mt-8 border-t border-border pt-4 text-xs leading-relaxed text-ink-secondary">
                  <p>Source: {usdRates.data.source}</p>
                  <p className="mt-1 text-ink-subtle">
                    Indicative rates only &middot; Updated {formatRelativeTime(usdRates.data.updatedAt)}
                  </p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Interactive Historical Chart */}
      <section className="border-b border-border bg-bg py-14 sm:py-18">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:items-start">
            {/* Left editorial column */}
            <div className="flex flex-col justify-between">
              <div>
                <h2 className="heading-section text-ink">
                  See where a rate has been
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                  Inspect verified European Central Bank reference series across 1D, 1W, 1M, 3M,
                  6M, 1Y, and ALL timeframes.
                </p>
                <Link
                  href="/historical-rates"
                  className="mt-6 inline-flex items-center justify-center rounded-md bg-[#111111] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black"
                >
                  Explore history
                </Link>
              </div>

              <div className="mt-8 border-t border-border pt-4 text-xs leading-relaxed text-ink-secondary">
                <p>
                  Coverage includes 30 ECB-tracked currencies such as USD, EUR, GBP, BRL, INR,
                  CAD, AUD, and JPY. Pairs outside ECB coverage show an explicit notice instead
                  of synthetic estimates.
                </p>
              </div>
            </div>

            {/* Right elevated framed historical chart */}
            <div className="min-w-0 rounded-xl border border-border bg-surface-elevated p-3 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.18)] sm:p-5">
              <HistoricalRatesExplorer initialBase="USD" initialQuote="BRL" />
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-4">
        <AdSlot id="home-mid" />
      </Container>

      {/* 6. Latest Articles — Staggered 3-Card Editorial Trio */}
      <section className="border-b border-border bg-surface-elevated py-14 sm:py-18">
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              title="Latest articles &amp; guides"
              description="Practical explanations of transfer fees, freelancer pricing, travel budgeting, and exchange-rate mechanics."
            />
            <div className="flex items-center gap-5 text-sm font-medium">
              <Link href="/blog" className="text-ink underline underline-offset-4 hover:text-ink-secondary">
                All articles →
              </Link>
              <Link href="/guides" className="text-ink-secondary hover:text-ink">
                Core guides →
              </Link>
            </div>
          </div>

          <StaggeredArticleTrio articles={trioArticles} categoryMap={categoryMap} />
        </Container>
      </section>

      {/* 9. Frequently Asked Questions */}
      <section className="bg-bg py-14 sm:py-18">
        <Container className="max-w-4xl">
          <SectionHeading
            title="Frequently asked questions"
            description="How indicative mid-market rates, data updates, and historical series work."
          />

          <div className="mt-8 divide-y divide-border border-y border-border">
            {faqs.map((faq) => (
              <details key={faq.id} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium text-ink sm:text-lg">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-base text-ink-secondary transition-transform duration-150 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-2.5 max-w-2xl space-y-2 text-sm leading-relaxed text-ink-secondary">
                  <p>{faq.answer}</p>
                  {faq.linkHref && faq.linkLabel && (
                    <Link
                      href={faq.linkHref}
                      className="inline-flex text-xs font-medium text-ink underline underline-offset-4"
                    >
                      {faq.linkLabel} →
                    </Link>
                  )}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

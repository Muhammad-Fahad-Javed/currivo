import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConverterCard } from "@/components/converter/ConverterCard";
import { RateDisclaimer } from "@/components/ui/Disclaimer";
import { AdSlot } from "@/components/ads/AdSlot";
import { parsePairSlug, relatedPairs, pairSlug } from "@/lib/currency/pairs";
import { getCurrency } from "@/lib/currency/currencies";
import { getPairRate } from "@/lib/currency/api";
import { formatAmount, formatRate, formatRelativeTime } from "@/lib/currency/format";
import { absoluteUrl } from "@/lib/config";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ pair: string }>;
}

const TABLE_AMOUNTS = [1, 5, 10, 20, 50, 100, 500, 1000, 5000];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { pair: slug } = await params;
  const resolved = parsePairSlug(slug);
  if (!resolved) return {};

  const { base, quote } = resolved;
  const baseCurrency = getCurrency(base);
  const quoteCurrency = getCurrency(quote);
  const title = `${base} to ${quote} Currency Converter`;
  const description = `Convert ${baseCurrency?.name || base} to ${quoteCurrency?.name || quote} with today's mid-market exchange rate, a conversion table, and guidance on how the rate is calculated.`;

  return {
    title,
    description,
    alternates: { canonical: `/${resolved.slug}` },
    openGraph: { title: `${title} | Currivo`, description, url: absoluteUrl(`/${resolved.slug}`) },
  };
}

export default async function PairPage({ params }: PageProps) {
  const { pair: slug } = await params;
  const resolved = parsePairSlug(slug);
  if (!resolved) notFound();

  const { base, quote, content } = resolved;
  const baseCurrency = getCurrency(base);
  const quoteCurrency = getCurrency(quote);
  const result = await getPairRate(base, quote);
  const reverseResult = await getPairRate(quote, base);
  const related = relatedPairs(base, quote);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Convert", item: absoluteUrl("/converter") },
      { "@type": "ListItem", position: 3, name: `${base} to ${quote}`, item: absoluteUrl(`/${resolved.slug}`) },
    ],
  };

  const faqJsonLd = content?.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <Container className="py-10 sm:py-14">
        <Breadcrumbs base={base} quote={quote} />

        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          {base} to {quote} <span className="text-ink-faint">Currency Converter</span>
        </h1>
        <p className="mt-2 text-ink-muted">
          {baseCurrency?.name} ({base}) to {quoteCurrency?.name} ({quote})
        </p>

        <p className="mt-6 max-w-3xl text-ink-muted leading-relaxed">
          {content?.intro ??
            `Use this page to convert ${baseCurrency?.name || base} to ${quoteCurrency?.name || quote} using an indicative mid-market exchange rate, updated regularly from Currivo's data provider.`}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <ConverterCard initialFrom={base} initialTo={quote} initialAmount={100} />

            {result.ok ? (
              <p className="mt-4 font-mono text-sm tabular text-ink-muted">
                1 {base} = {formatRate(result.data.rate)} {quote} · updated {formatRelativeTime(result.data.updatedAt)} · source: {result.data.source}
              </p>
            ) : (
              <p className="mt-4 text-sm text-rust">{result.error}</p>
            )}
          </div>

          <aside className="rounded-sm border border-line bg-paper-raised p-6">
            <h2 className="font-display text-lg text-ink">Conversion table</h2>
            {result.ok ? (
              <table className="mt-4 w-full text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-faint">
                    <th className="pb-2 font-medium">{base}</th>
                    <th className="pb-2 font-medium text-right">{quote}</th>
                  </tr>
                </thead>
                <tbody className="tabular font-mono">
                  {TABLE_AMOUNTS.map((amt) => (
                    <tr key={amt} className="border-b border-line/70">
                      <td className="py-2 text-ink-muted">{formatAmount(amt, base)}</td>
                      <td className="py-2 text-right text-ink">{formatAmount(amt * result.data.rate, quote)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="mt-3 text-sm text-rust">Rate data is temporarily unavailable.</p>
            )}
            <RateDisclaimer className="mt-4" />
          </aside>
        </div>

        <AdSlot id="pair-mid" className="mt-12" />

        {/* Reverse conversion */}
        <section className="mt-12 border-t border-line pt-10">
          <SectionHeading title={`${quote} to ${base}`} description={`Need the reverse conversion? Here's the current ${quote} to ${base} rate.`} />
          {reverseResult.ok ? (
            <p className="mt-4 font-mono text-sm tabular text-ink-muted">
              1 {quote} = {formatRate(reverseResult.data.rate)} {base}
            </p>
          ) : (
            <p className="mt-4 text-sm text-rust">{reverseResult.error}</p>
          )}
        </section>

        {/* How to convert */}
        <section className="mt-12 border-t border-line pt-10">
          <SectionHeading title={`How to convert ${base} to ${quote}`} />
          <p className="mt-4 max-w-3xl leading-relaxed text-ink-muted">
            {content?.howTo ??
              `Enter an amount in ${base}, and Currivo multiplies it by the current mid-market rate to estimate the ${quote} equivalent. Keep in mind that banks and payment providers usually apply their own margin on top of this rate.`}
          </p>
        </section>

        {/* Factors */}
        <section className="mt-12 border-t border-line pt-10">
          <SectionHeading title={`What moves the ${base}/${quote} rate`} />
          <ul className="mt-4 max-w-2xl space-y-2">
            {(content?.factors ?? [
              "Central bank interest rate decisions in both countries",
              "Trade balance and capital flows",
              "Inflation data and economic growth expectations",
              "Broader global risk sentiment",
            ]).map((f) => (
              <li key={f} className="flex gap-3 text-sm text-ink-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        {content?.faq && content.faq.length > 0 && (
          <section className="mt-12 border-t border-line pt-10">
            <SectionHeading title="Frequently asked questions" />
            <div className="mt-4 max-w-3xl divide-y divide-line">
              {content.faq.map((f) => (
                <details key={f.question} className="py-4">
                  <summary className="cursor-pointer font-display text-lg text-ink">{f.question}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-12 border-t border-line pt-10">
            <SectionHeading title="Related conversions" />
            <div className="mt-4 flex flex-wrap gap-3">
              {related.map((p) => (
                <Link
                  key={p.base}
                  href={`/${pairSlug(p.base, p.quote)}`}
                  className="rounded-sm border border-line px-4 py-2 text-sm text-ink-muted transition-colors hover:border-emerald hover:text-emerald-strong"
                >
                  {p.base} to {p.quote}
                </Link>
              ))}
              <Link href="/converter" className="rounded-sm border border-line px-4 py-2 text-sm text-ink-muted transition-colors hover:border-emerald hover:text-emerald-strong">
                All currencies →
              </Link>
            </div>
          </section>
        )}
      </Container>
    </>
  );
}

function Breadcrumbs({ base, quote }: { base: string; quote: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-ink-faint">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-ink">Home</Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/converter" className="hover:text-ink">Convert</Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-ink-muted">{base} to {quote}</li>
      </ol>
    </nav>
  );
}

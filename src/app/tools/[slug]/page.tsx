import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AdSlot } from "@/components/ads/AdSlot";
import { CurrencyConverterDashboard } from "@/components/converter/CurrencyConverterDashboard";
import { FreelancerCalculator } from "@/components/converter/FreelancerCalculator";
import { SalaryConverter } from "@/components/converter/SalaryConverter";
import { TravelMoneyCalculator } from "@/components/converter/TravelMoneyCalculator";
import { ShoppingCalculator } from "@/components/converter/ShoppingCalculator";
import { ExchangeRateCalculator } from "@/components/tools/ExchangeRateCalculator";
import { TransferFeeCalculator } from "@/components/tools/TransferFeeCalculator";
import { PercentageCalculator } from "@/components/tools/PercentageCalculator";
import { CurrencyComparisonTool } from "@/components/tools/CurrencyComparisonTool";
import { HourlyRateCalculator } from "@/components/tools/HourlyRateCalculator";
import { MonthlyIncomeCalculator } from "@/components/tools/MonthlyIncomeCalculator";
import { InflationCalculator } from "@/components/tools/InflationCalculator";
import { CryptoTaxCalculator } from "@/components/tools/CryptoTaxCalculator";
import { FINANCIAL_TOOLS, getToolBySlug } from "@/lib/tools/registry";
import { absoluteUrl } from "@/lib/config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FINANCIAL_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return {
    title: tool.seoTitle,
    description: tool.metaDescription,
    alternates: { canonical: tool.href },
    openGraph: {
      title: `${tool.seoTitle} | Currivo Exchange`,
      description: tool.metaDescription,
      url: absoluteUrl(tool.href),
    },
  };
}

function renderToolWidget(slug: string) {
  switch (slug) {
    case "currency-converter":
      return <CurrencyConverterDashboard />;
    case "exchange-rate-calculator":
      return <ExchangeRateCalculator />;
    case "freelancer-calculator":
      return <FreelancerCalculator />;
    case "salary-converter":
      return <SalaryConverter />;
    case "travel-money-calculator":
      return <TravelMoneyCalculator />;
    case "transfer-fee-calculator":
      return <TransferFeeCalculator />;
    case "percentage-calculator":
      return <PercentageCalculator />;
    case "currency-comparison":
      return <CurrencyComparisonTool />;
    case "shopping-calculator":
      return <ShoppingCalculator />;
    case "hourly-rate-calculator":
      return <HourlyRateCalculator />;
    case "monthly-income-calculator":
      return <MonthlyIncomeCalculator />;
    case "inflation-calculator":
      return <InflationCalculator />;
    case "crypto-tax-calculator":
      return <CryptoTaxCalculator />;
    default:
      return null;
  }
}

export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const relatedTools = tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${tool.title} — Currivo Exchange`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    url: absoluteUrl(tool.href),
    description: tool.metaDescription,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Tools", item: absoluteUrl("/tools") },
      { "@type": "ListItem", position: 3, name: tool.title, item: absoluteUrl(tool.href) },
    ],
  };

  const isWide =
    slug === "currency-comparison" ||
    slug === "currency-converter" ||
    slug === "crypto-tax-calculator";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Container className="py-10 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-xs text-ink-subtle">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/tools" className="hover:text-ink">
                Tools
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">{tool.title}</li>
          </ol>
        </nav>

        <div className="mt-4 max-w-3xl">
          <span
            className="inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
            style={{ backgroundColor: tool.cardBg, color: tool.accentColor }}
          >
            {tool.category}
          </span>
          <h1 className="heading-hero mt-3 text-ink">
            {tool.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">{tool.description}</p>
        </div>

        <div className={`mt-8 ${isWide ? "w-full" : "max-w-3xl"}`}>
          {renderToolWidget(slug)}
        </div>

        <AdSlot id={`tool-${slug}`} className="mt-10 max-w-3xl" />

        {/* Formula & Worked Example */}
        <section className="mt-12 grid max-w-4xl grid-cols-1 gap-6 border-t border-border pt-10 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="font-display text-2xl text-ink">How the calculation works</h2>
            <p className="mt-3 rounded-md border border-border bg-bg p-3.5 font-mono text-xs leading-relaxed text-ink">
              {tool.formulaSummary}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="font-display text-2xl text-ink">Practical example</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {tool.exampleSummary}
            </p>
          </div>
        </section>

        {/* FAQs */}
        {tool.faqs.length > 0 && (
          <section className="mt-12 max-w-3xl border-t border-border pt-10">
            <SectionHeading title="Frequently asked questions" />
            <div className="mt-6 divide-y divide-border border-y border-border">
              {tool.faqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-ink">
                    <span>{faq.question}</span>
                    <span className="text-ink-subtle transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related Tools & Educational Links */}
        <section className="mt-12 border-t border-border pt-10">
          <SectionHeading title="Related tools & guides" />
          <div className="mt-5 flex flex-wrap gap-2.5">
            {relatedTools.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.href}
                className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-dark hover:text-on-dark"
              >
                {rel.title}
              </Link>
            ))}
            {tool.relatedGuideLinks.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="rounded-md border border-border bg-bg px-4 py-2 text-sm text-ink-secondary transition-colors hover:border-ink hover:text-ink"
              >
                {g.label} →
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}

import type { Metadata } from "next";
import { ConverterCard } from "@/components/converter/ConverterCard";
import { Container } from "@/components/ui/Container";
import { AdSlot } from "@/components/ads/AdSlot";
import { currencyList } from "@/lib/currency/currencies";
import { absoluteUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "Currency Converter",
  description:
    "Convert between world currencies with a live mid-market exchange rate, including USD, GBP, EUR, PKR, AED, SAR, and more.",
  alternates: { canonical: "/converter" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Currivo Currency Converter",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  url: absoluteUrl("/converter"),
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function ConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container className="py-12 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">Tool</p>
          <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Currency converter
          </h1>
          <p className="mt-3 text-ink-muted leading-relaxed">
            Convert between {currencyList.length} currencies using an indicative mid-market
            exchange rate. Search by currency code, name, or country.
          </p>
        </div>

        <div className="mt-8 max-w-2xl">
          <ConverterCard />
        </div>

        <div className="mt-12 max-w-2xl">
          <AdSlot id="converter-below" />
        </div>
      </Container>
    </>
  );
}

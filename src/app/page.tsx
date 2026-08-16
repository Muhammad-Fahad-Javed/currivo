import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConverterCard } from "@/components/converter/ConverterCard";
import { AdSlot } from "@/components/ads/AdSlot";
import { featuredPairs, pairSlug } from "@/lib/currency/pairs";
import { getCurrency } from "@/lib/currency/currencies";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const tools = [
  { href: "/converter", title: "Currency Converter", desc: "Convert between any two of Currivo's supported currencies." },
  { href: "/freelancer-calculator", title: "Freelancer Calculator", desc: "See what lands in your account after platform and payout fees." },
  { href: "/salary-converter", title: "Salary Converter", desc: "Compare a salary across currencies and pay periods." },
  { href: "/travel-money-calculator", title: "Travel Money Calculator", desc: "Budget a trip using a daily spend estimate." },
  { href: "/shopping-currency-calculator", title: "Shopping Calculator", desc: "Price an item in your own currency before you buy." },
  { href: "/currency-comparison", title: "Currency Comparison", desc: "Compare two currencies and see recent movement." },
];

const faqs = [
  {
    q: "What is a currency exchange rate?",
    a: "An exchange rate is the price of one currency expressed in another — for example, how many Pakistani Rupees one US Dollar can be exchanged for. Rates move continuously based on supply, demand, and macroeconomic factors.",
  },
  {
    q: "How does Currivo calculate conversions?",
    a: "Currivo multiplies your amount by the current mid-market rate for the currency pair you select. The mid-market rate is the midpoint between global buy and sell prices, before any provider margin is added.",
  },
  {
    q: "How often are exchange rates updated?",
    a: "Rates are refreshed from our data provider roughly every few minutes. Each result shows exactly when the rate was last updated, so you always know how current it is.",
  },
  {
    q: "Why can my bank show a different rate?",
    a: "Banks, card networks, and money transfer services add their own margin on top of the mid-market rate, and some charge a separate fee. That's why the amount you receive is usually a little different from Currivo's estimate.",
  },
  {
    q: "What is the mid-market rate?",
    a: "It's the exchange rate used by banks and financial institutions when trading currencies with each other, without any retail margin added. It's the most neutral reference point for what a currency is 'really' worth.",
  },
  {
    q: "Can I use Currivo for international payments?",
    a: "Currivo is an information tool, not a payment or transfer service. Use it to understand rates and estimate amounts before choosing a bank, card, or transfer provider to complete a payment.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <Container className="grid grid-cols-1 gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="animate-rise" style={{ animationDelay: "40ms" }}>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">
              Currency conversion, done clearly
            </p>
            <h1 className="mt-3 font-display text-5xl font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Know your
              <br />
              money&rsquo;s value.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">
              Convert currencies instantly, compare rates, explore historical movement, and
              make smarter international money decisions.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/converter"
                className="inline-flex items-center rounded-sm bg-emerald px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-strong"
              >
                Open full converter
              </Link>
              <Link href="/guides/how-currency-conversion-works" className="text-sm text-ink-muted hover:text-ink">
                How conversion works →
              </Link>
            </div>
          </div>

          <div className="animate-rise" style={{ animationDelay: "140ms" }}>
            <ConverterCard />
          </div>
        </Container>
      </section>

      {/* Popular conversions */}
      <section className="border-b border-line py-16">
        <Container>
          <SectionHeading
            eyebrow="Most searched"
            title="Popular currency conversions"
            description="Live, dedicated pages for the pairs people check most, each with rate tables, guidance, and context — not just a number."
          />
          <div className="mt-8 divide-y divide-line border-y border-line">
            {featuredPairs.map((pair) => {
              const base = getCurrency(pair.base);
              const quote = getCurrency(pair.quote);
              return (
                <Link
                  key={pair.base}
                  href={`/${pairSlug(pair.base, pair.quote)}`}
                  className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-emerald-tint/40"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-sm text-ink-faint tabular">
                      {base?.flag} {quote?.flag}
                    </span>
                    <span className="font-display text-lg text-ink">
                      {pair.base} <span className="text-ink-faint">→</span> {pair.quote}
                    </span>
                    <span className="hidden text-sm text-ink-muted sm:inline">
                      {base?.name} to {quote?.name}
                    </span>
                  </span>
                  <span className="text-sm text-emerald-strong opacity-0 transition-opacity group-hover:opacity-100">
                    View rate →
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Why Currivo */}
      <section className="border-b border-line py-16">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Why Currivo" title="Built to be useful, not just fast" />
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {[
              { t: "Clear rates", d: "Every result shows the exact rate used and when it was last updated — no hidden math." },
              { t: "Real tools", d: "Calculators built for freelancers, travelers, and shoppers, not just a single conversion box." },
              { t: "Global coverage", d: "Support for major world currencies alongside deep coverage of Pakistan-focused pairs." },
              { t: "Transparent methodology", d: "We show our data source and never fill gaps with invented numbers." },
            ].map((item) => (
              <div key={item.t}>
                <dt className="font-display text-lg text-ink">{item.t}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.d}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container className="py-10">
        <AdSlot id="home-mid" />
      </Container>

      {/* Tools */}
      <section className="border-b border-y border-line py-16">
        <Container>
          <SectionHeading
            eyebrow="Money tools"
            title="Beyond a single conversion"
            description="Purpose-built calculators for the situations people actually search for."
          />
          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="flex flex-col justify-between gap-6 bg-paper-raised p-6 transition-colors hover:bg-emerald-tint/40"
              >
                <div>
                  <h3 className="font-display text-lg text-ink">{tool.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{tool.desc}</p>
                </div>
                <span className="text-sm font-medium text-emerald-strong">Open tool →</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Historical preview */}
      <section className="border-b border-line py-16">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Movement over time"
              title="See how a rate got here"
              description="Rates don't move in a straight line. Currivo's historical view shows recent movement across 7, 30, 90, or 365 days for supported currency pairs, sourced from published reference rates."
            />
            <Link href="/historical-rates" className="mt-6 inline-flex items-center text-sm font-medium text-emerald-strong">
              Explore historical rates →
            </Link>
          </div>
          <DecorativeSparkline />
        </Container>
      </section>

      {/* Guides */}
      <section className="border-b border-line py-16">
        <Container>
          <SectionHeading
            eyebrow="Learn"
            title="Currency guides"
            description="Straightforward explanations of how exchange rates and conversion actually work."
          />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/guides/how-currency-conversion-works", t: "How Currency Conversion Works" },
              { href: "/guides/mid-market-exchange-rate", t: "What Is a Mid-Market Exchange Rate?" },
              { href: "/guides/currency-conversion-fees", t: "Understanding Currency Conversion Fees" },
              { href: "/guides/usd-to-pkr-guide", t: "How to Convert USD to PKR" },
              { href: "/guides/exchange-rate-guide", t: "Why Exchange Rates Change" },
              { href: "/guides/gbp-to-pkr-guide", t: "GBP to PKR: What to Know" },
            ].map((g) => (
              <Link key={g.href} href={g.href} className="group border-b border-line pb-4">
                <h3 className="font-display text-lg text-ink group-hover:text-emerald-strong">{g.t}</h3>
                <span className="mt-2 inline-block text-sm text-ink-faint">Read guide →</span>
              </Link>
            ))}
          </div>
          <Link href="/guides" className="mt-8 inline-flex text-sm font-medium text-emerald-strong">
            View all guides →
          </Link>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-b border-line py-16">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Questions" title="Frequently asked" />
          <div className="mt-8 divide-y divide-line border-t border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg text-ink">
                  {f.q}
                  <span className="shrink-0 text-ink-faint transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Trust */}
      <section className="py-14">
        <Container className="max-w-3xl text-center">
          <p className="font-display text-xl italic text-ink-muted">
            &ldquo;Currivo is a trustworthy place to understand what your money is worth.&rdquo;
          </p>
          <p className="mt-4 text-sm text-ink-faint">
            Rates are indicative and may differ from rates offered by banks, payment
            providers, cards, or exchange services. Currivo does not provide financial advice.
          </p>
        </Container>
      </section>
    </>
  );
}

function DecorativeSparkline() {
  // Purely illustrative pattern — not a representation of real rate data.
  const points = "0,42 20,38 40,45 60,30 80,34 100,20 120,26 140,12 160,18 180,8";
  return (
    <div className="rounded-sm border border-line bg-paper-raised p-8" aria-hidden="true">
      <svg viewBox="0 0 180 50" className="w-full" preserveAspectRatio="none">
        <polyline points={points} fill="none" stroke="var(--color-emerald)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p className="mt-4 text-xs text-ink-faint">Illustrative only — see live figures on the historical rates page.</p>
    </div>
  );
}

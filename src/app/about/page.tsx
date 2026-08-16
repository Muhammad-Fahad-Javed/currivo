import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About Currivo",
  description: "What Currivo is, how it gets its exchange rate data, and where its limitations are.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">Company</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          About Currivo
        </h1>
      </div>

      <div className="mt-10 max-w-2xl space-y-10">
        <section>
          <h2 className="font-display text-2xl text-ink">What Currivo is</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Currivo is a currency conversion and money-tools website. It exists to make one
            specific thing easy: understanding what an amount of money in one currency is
            worth in another, without wading through jargon or a cluttered interface.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">Why it exists</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Most currency converters treat the conversion as the whole product. Currivo
            started from the observation that the number itself is rarely the full answer —
            people also want to know how that number was reached, how fresh it is, and what
            might make their actual bank or transfer rate different. So alongside a fast
            converter, Currivo includes calculators for the situations people actually search
            for: freelance income, salary comparisons, travel budgets, and online shopping.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">Who it helps</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Currivo is built for freelancers billing overseas clients, students and workers
            abroad, travelers budgeting a trip, online shoppers comparing prices across
            currencies, and small businesses working with international suppliers or
            customers — with a particular focus on currency pairs relevant to Pakistan.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">How rates are obtained</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Live rates are retrieved from a third-party exchange rate data provider and
            represent an indicative mid-market rate — the midpoint between global buy and
            sell prices, without any retail margin added. Historical rate data comes from a
            separate provider that publishes reference rates for major currencies.
          </p>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Currivo does not set, influence, or guarantee any exchange rate, and it is not a
            bank, broker, or money transfer service.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">How frequently data updates</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Live rates refresh roughly every few minutes from our data provider. Every result
            on Currivo shows exactly when the underlying rate was last updated, so you can
            judge its freshness for yourself rather than assuming it&rsquo;s live-live.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">Limitations</h2>
          <ul className="mt-3 space-y-2">
            {[
              "Rates shown are indicative and will typically differ from what a bank, card network, or transfer provider actually offers.",
              "Historical data coverage is limited to currencies tracked by our historical data provider — Currivo will say so clearly when a pair isn't available, rather than estimate.",
              "Currivo is an information tool, not a payment, transfer, or investment service, and nothing on this site is financial advice.",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm text-ink-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">Contact</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Questions, corrections, or feedback are welcome via the{" "}
            <Link href="/contact" className="text-emerald-strong hover:underline">contact page</Link>.
          </p>
        </section>
      </div>
    </Container>
  );
}

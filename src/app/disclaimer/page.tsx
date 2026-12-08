import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Currivo's disclaimer regarding exchange rate accuracy and financial advice.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-normal tracking-tight text-ink sm:text-5xl">Financial Disclaimer</h1>

        <div className="mt-10 space-y-6 border-t border-border pt-8 text-sm leading-relaxed text-ink-secondary">
          <p>
            Exchange rates and calculations shown on Currivo are provided for general
            informational purposes only. They are indicative mid-market rates sourced from
            third-party data providers and are not a guarantee of the rate you will actually
            receive from any bank, card network, exchange company, or transfer provider.
          </p>
          <p>
            Actual rates offered by financial institutions typically include a margin above
            the mid-market rate, and may also involve separate fees. The amount you receive
            or are charged in a real transaction can differ meaningfully from figures shown
            on this site.
          </p>
          <p>
            Currivo is not a bank, broker, money transfer operator, or financial institution,
            and is not registered as a provider of financial services. Nothing on this site
            constitutes financial, investment, tax, or legal advice, and Currivo does not
            recommend any specific provider, product, or course of action.
          </p>
          <p>
            Historical rate data is sourced from a third-party reference rate provider and is
            limited to the currencies that provider tracks. Where historical data isn&rsquo;t
            available for a currency pair, Currivo states this explicitly rather than
            estimating or extrapolating a figure.
          </p>
          <p>
            Before making a financial decision, particularly one involving a significant
            amount of money, compare current rates directly with your intended bank or
            provider and, where appropriate, consult a qualified financial professional.
          </p>
        </div>
      </div>
    </Container>
  );
}

import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ShoppingCalculator } from "@/components/converter/ShoppingCalculator";

export const metadata: Metadata = {
  title: "Shopping Currency Calculator",
  description: "See what a product priced in another currency costs in your own currency before you buy.",
  alternates: { canonical: "/shopping-currency-calculator" },
};

export default function ShoppingCalculatorPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">Tool</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Shopping calculator
        </h1>
        <p className="mt-3 text-ink-muted leading-relaxed">
          Enter a product&rsquo;s listed price to estimate what it costs in your own
          currency, with an optional allowance for card or import fees.
        </p>
      </div>

      <div className="mt-8 max-w-2xl">
        <ShoppingCalculator />
      </div>
    </Container>
  );
}

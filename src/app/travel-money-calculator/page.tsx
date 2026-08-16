import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { TravelMoneyCalculator } from "@/components/converter/TravelMoneyCalculator";

export const metadata: Metadata = {
  title: "Travel Money Calculator",
  description: "Estimate the total cost of a trip based on your daily budget, trip length, and destination currency.",
  alternates: { canonical: "/travel-money-calculator" },
};

export default function TravelMoneyCalculatorPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">Tool</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Travel money calculator
        </h1>
        <p className="mt-3 text-ink-muted leading-relaxed">
          Set a daily budget and trip length to estimate how much spending money to bring,
          converted to your destination&rsquo;s currency.
        </p>
      </div>

      <div className="mt-8 max-w-2xl">
        <TravelMoneyCalculator />
      </div>
    </Container>
  );
}

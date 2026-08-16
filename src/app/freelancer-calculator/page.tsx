import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { FreelancerCalculator } from "@/components/converter/FreelancerCalculator";

export const metadata: Metadata = {
  title: "Freelancer Currency Calculator",
  description:
    "Estimate what you'll actually receive from international freelance income after platform fees, other fees, and currency conversion.",
  alternates: { canonical: "/freelancer-calculator" },
};

export default function FreelancerCalculatorPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">Tool</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Freelancer calculator
        </h1>
        <p className="mt-3 text-ink-muted leading-relaxed">
          Enter what a client is paying you, your platform&rsquo;s fee, and any other
          deductions to estimate what actually lands in your account — converted to your
          local currency.
        </p>
      </div>

      <div className="mt-8 max-w-2xl">
        <FreelancerCalculator />
      </div>
    </Container>
  );
}

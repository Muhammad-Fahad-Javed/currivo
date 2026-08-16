import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SalaryConverter } from "@/components/converter/SalaryConverter";

export const metadata: Metadata = {
  title: "Salary Converter",
  description: "Compare a salary across currencies and pay periods — hourly, monthly, and yearly equivalents.",
  alternates: { canonical: "/salary-converter" },
};

export default function SalaryConverterPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">Tool</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Salary converter
        </h1>
        <p className="mt-3 text-ink-muted leading-relaxed">
          Enter a salary in any currency and pay period to see its hourly, monthly, and
          yearly equivalent in another currency.
        </p>
      </div>

      <div className="mt-8 max-w-3xl">
        <SalaryConverter />
      </div>
    </Container>
  );
}

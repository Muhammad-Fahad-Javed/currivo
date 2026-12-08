import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { FinancialToolsGrid } from "@/components/tools/FinancialToolsGrid";
import { FINANCIAL_TOOLS } from "@/lib/tools/registry";
import { readCmsStore } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Financial Tools & Currency Calculators",
  description:
    "Explore Currivo Exchange's 12 free financial tools: currency converter, exchange rate spread calculator, freelancer income, salary, transfer fee, travel, shopping, hourly rate, monthly income, percentage, comparison, and inflation calculators.",
  alternates: { canonical: "/tools" },
};

const categories = ["Conversion", "Income & Freelance", "Travel & Shopping", "Analysis"] as const;

export default function ToolsDirectoryPage() {
  const { toolOverrides } = readCmsStore();
  const mergedTools = FINANCIAL_TOOLS.map((t) => ({
    ...t,
    title: toolOverrides[t.slug]?.title || t.title,
    description: toolOverrides[t.slug]?.description || t.description,
    cardBg: toolOverrides[t.slug]?.cardBg || t.cardBg,
    accentColor: toolOverrides[t.slug]?.accentColor || t.accentColor,
  }));

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <h1 className="heading-hero text-ink">
          Financial tools &amp; calculators
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          Twelve purpose-built calculators for currency conversion, cross-border freelancing,
          transfer cost analysis, salaries, travel budgeting, and purchasing-power modeling.
        </p>
      </div>

      <div className="mt-12 space-y-14">
        {categories.map((cat) => {
          const items = mergedTools.filter((t) => t.category === cat);
          return (
            <section key={cat} className="border-t border-border pt-8">
              <h2 className="mb-5 text-sm font-medium text-ink-secondary">
                {cat}
              </h2>
              <FinancialToolsGrid tools={items} />
            </section>
          );
        })}
      </div>
    </Container>
  );
}

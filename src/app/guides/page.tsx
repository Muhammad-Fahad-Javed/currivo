import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { guides } from "@/data/guides";

export const metadata: Metadata = {
  title: "Currency Guides",
  description: "Clear, practical explanations of how exchange rates, conversion, and transfer fees actually work.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-strong">Learn</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Currency guides
        </h1>
        <p className="mt-3 text-ink-muted leading-relaxed">
          Straightforward explanations of how currency conversion, exchange rates, and fees
          actually work — written to answer real questions, not to rank for keywords.
        </p>
      </div>

      <div className="mt-10 divide-y divide-line border-t border-line">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="group flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h2 className="font-display text-xl text-ink group-hover:text-emerald-strong">{g.title}</h2>
              <p className="mt-1 max-w-2xl text-sm text-ink-muted">{g.description}</p>
            </div>
            <span className="shrink-0 text-sm text-emerald-strong">Read →</span>
          </Link>
        ))}
      </div>
    </Container>
  );
}

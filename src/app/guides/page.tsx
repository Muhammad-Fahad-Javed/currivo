import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { guides } from "@/data/guides";

export const metadata: Metadata = {
  title: "Currency Guides — How Exchange Rates & Fees Work",
  description:
    "Clear, practical explanations of how exchange rates, mid-market conversions, and transfer fees work.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  const leadTrios: typeof guides[] = [];
  for (let i = 0; i < guides.length; i += 3) {
    leadTrios.push(guides.slice(i, i + 3));
  }

  const variants = [
    "border border-border bg-surface text-ink md:min-h-[250px]",
    "dark-section bg-[#0e1117] text-white md:min-h-[340px]",
    "bg-[#3b33d6] text-white md:min-h-[295px]",
  ];

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h1 className="heading-hero text-ink">Currency guides</h1>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Straightforward reference explainers on exchange mechanics, mid-market benchmarks, and
            corridor-specific realities.
          </p>
        </div>
        <Link href="/blog" className="text-sm font-medium text-ink underline underline-offset-4">
          Explore the Journal →
        </Link>
      </div>

      <div className="mt-10 space-y-8">
        {leadTrios.map((group, gIdx) => (
          <div key={gIdx} className="grid grid-cols-1 gap-5 md:grid-cols-3 md:items-end">
            {group.map((g, idx) => {
              const v = variants[idx % 3];
              const isDark = idx % 3 !== 0;
              return (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className={`group flex flex-col justify-between rounded-xl p-6 transition-transform duration-200 hover:-translate-y-1 ${v}`}
                >
                  <div>
                    <p className={`font-mono text-xs ${isDark ? "text-white/65" : "text-ink-secondary"}`}>
                      Guide · Updated {g.updated}
                    </p>
                    <h2 className={`mt-3 text-xl font-semibold leading-snug ${isDark ? "text-white" : "text-ink"}`}>
                      {g.title}
                    </h2>
                  </div>
                  <div className="mt-6">
                    <p className={`text-sm leading-relaxed ${isDark ? "text-white/80" : "text-ink-secondary"}`}>
                      {g.description}
                    </p>
                    <span className={`mt-4 inline-block text-xs font-semibold group-hover:underline underline-offset-4 ${isDark ? "text-white" : "text-ink"}`}>
                      Read guide →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </Container>
  );
}

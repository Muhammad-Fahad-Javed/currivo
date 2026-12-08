import Link from "next/link";
import type { Article } from "@/lib/cms/types";

export interface StaggeredHighlightItem {
  metric: string;
  title: string;
  lead?: string;
  description: string;
  href: string;
  actionLabel: string;
}

const DEFAULT_HIGHLIGHTS: StaggeredHighlightItem[] = [
  {
    metric: "36",
    title: "Global Currencies",
    description:
      "Live indicative mid-market benchmarks refreshed every 5 minutes across USD, PKR, BRL, EUR, GBP, AED, and 30 more currencies.",
    href: "/rates",
    actionLabel: "View live rates →",
  },
  {
    metric: "12 Tools\nBuilt for\nReal Math",
    title: "Freelancer, Salary & Transfer Calculators",
    lead: "Calculate net payouts, FX spreads, travel budgets, and inflation transparently.",
    description:
      "Every calculator uses live rate feeds and documented formulas with zero hidden assumptions.",
    href: "/tools",
    actionLabel: "Explore all 12 tools →",
  },
  {
    metric: "30+",
    title: "ECB Historical Series",
    description:
      "Verified European Central Bank daily reference charts from 1D to ALL with transparent coverage notices.",
    href: "/historical-rates",
    actionLabel: "Open historical charts →",
  },
];

export function StaggeredHighlights({
  items = DEFAULT_HIGHLIGHTS,
}: {
  items?: StaggeredHighlightItem[];
}) {
  const [left, center, right] = items;
  if (!left || !center || !right) return null;

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:items-end">
      {/* Left: Compact Light Card */}
      <Link
        href={left.href}
        className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-7 transition-transform duration-200 hover:-translate-y-1 md:min-h-[260px]"
      >
        <p className="font-mono text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {left.metric}
        </p>
        <div className="mt-8">
          <h3 className="text-base font-semibold text-ink">{left.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {left.description}
          </p>
          <span className="mt-4 inline-block text-xs font-semibold text-ink group-hover:underline underline-offset-4">
            {left.actionLabel}
          </span>
        </div>
      </Link>

      {/* Center: Tall Deep-Dark Card */}
      <Link
        href={center.href}
        className="dark-section group flex flex-col justify-between rounded-xl bg-[#0e1117] p-7 text-on-dark transition-transform duration-200 hover:-translate-y-1 md:min-h-[400px]"
      >
        <p className="whitespace-pre-line text-3xl font-semibold leading-[1.12] tracking-tight text-on-dark sm:text-[2.125rem]">
          {center.metric}
        </p>
        <div className="mt-10">
          <h3 className="text-base font-semibold leading-snug text-on-dark">
            {center.lead || center.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-on-dark-muted">
            {center.description}
          </p>
          <span className="mt-4 inline-block text-xs font-semibold text-on-dark group-hover:underline underline-offset-4">
            {center.actionLabel}
          </span>
        </div>
      </Link>

      {/* Right: Medium Accent Card */}
      <Link
        href={right.href}
        className="group flex flex-col justify-between rounded-xl bg-[#3b33d6] p-7 text-white transition-transform duration-200 hover:-translate-y-1 md:min-h-[325px]"
      >
        <p className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {right.metric}
        </p>
        <div className="mt-8">
          <h3 className="text-base font-semibold text-white">{right.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            {right.description}
          </p>
          <span className="mt-4 inline-block text-xs font-semibold text-white group-hover:underline underline-offset-4">
            {right.actionLabel}
          </span>
        </div>
      </Link>
    </div>
  );
}

/**
 * Renders 3 articles in the staggered 3-card editorial rhythm:
 * Light compact card · Tall dark card · Medium indigo/accent card.
 */
export function StaggeredArticleTrio({
  articles,
  categoryMap,
}: {
  articles: Article[];
  categoryMap: Record<string, string>;
}) {
  if (articles.length === 0) return null;

  const variants = [
    {
      wrapper: "border border-border bg-surface text-ink md:min-h-[340px]",
      meta: "text-ink-secondary",
      title: "text-ink",
      excerpt: "text-ink-secondary",
      cta: "text-ink",
    },
    {
      wrapper: "dark-section bg-[#0e1117] text-white md:min-h-[450px]",
      meta: "text-white/65",
      title: "text-white",
      excerpt: "text-white/75",
      cta: "text-white",
    },
    {
      wrapper: "bg-[#3b33d6] text-white md:min-h-[390px]",
      meta: "text-white/75",
      title: "text-white",
      excerpt: "text-white/80",
      cta: "text-white",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:items-end">
      {articles.slice(0, 3).map((article, idx) => {
        const v = variants[idx % 3];
        const catName = categoryMap[article.categorySlug] || article.categorySlug;

        return (
          <Link
            key={article.id}
            href={`/blog/${article.slug}`}
            className={`group flex flex-col justify-between overflow-hidden rounded-xl p-6 transition-transform duration-200 hover:-translate-y-1 ${v.wrapper}`}
          >
            <div>
              {article.featuredImage && (
                <div className="mb-5 aspect-[16/9] w-full overflow-hidden rounded-lg bg-black/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.featuredImage}
                    alt={article.featuredImageAlt || article.title}
                    width={800}
                    height={450}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <p className={`text-xs font-medium ${v.meta}`}>
                {catName} · {article.readingTimeMinutes} min read
              </p>
              <h3 className={`mt-2 text-xl font-semibold leading-snug tracking-tight ${v.title}`}>
                {article.title}
              </h3>
            </div>

            <div className="mt-6">
              <p className={`line-clamp-3 text-sm leading-relaxed ${v.excerpt}`}>
                {article.excerpt}
              </p>
              <span className={`mt-4 inline-block text-xs font-semibold group-hover:underline underline-offset-4 ${v.cta}`}>
                Read article →
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { StaggeredArticleTrio } from "@/components/ui/StaggeredCards";
import { getPublishedArticles, readCmsStore } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog & Currency Insights",
  description:
    "Practical guides and analysis on exchange rates, international transfers, freelancer pricing, travel budgeting, and cross-border finance.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const store = readCmsStore();
  const articles = getPublishedArticles();
  const categoryMap = Object.fromEntries(store.categories.map((c) => [c.slug, c.name]));

  const chunks: typeof articles[] = [];
  for (let i = 0; i < articles.length; i += 3) {
    chunks.push(articles.slice(i, i + 3));
  }

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <h1 className="heading-hero text-ink">Currivo Exchange Journal</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          Practical currency research, fee math, and cross-border money guides built around real
          user questions.
        </p>
      </div>

      <nav
        aria-label="Blog categories"
        className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-b border-border pb-3 text-sm"
      >
        <Link href="/blog" className="font-medium text-ink underline underline-offset-8">
          All Articles
        </Link>
        {store.categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/blog/category/${cat.slug}`}
            className="text-ink-secondary transition-colors hover:text-ink"
          >
            {cat.name}
          </Link>
        ))}
      </nav>

      {articles.length === 0 ? (
        <p className="mt-12 text-sm text-ink-subtle">No published articles yet.</p>
      ) : (
        <div className="mt-10 space-y-10">
          {chunks.map((group, idx) => (
            <StaggeredArticleTrio
              key={idx}
              articles={group}
              categoryMap={categoryMap}
            />
          ))}
        </div>
      )}
    </Container>
  );
}

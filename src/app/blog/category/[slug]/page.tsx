import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { StaggeredArticleTrio } from "@/components/ui/StaggeredCards";
import { getArticlesByCategory, readCmsStore } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const store = readCmsStore();
  const category = store.categories.find((c) => c.slug === slug);
  if (!category) return {};
  const count = getArticlesByCategory(slug).length;

  return {
    title: `${category.name} Articles`,
    description: category.description,
    alternates: { canonical: `/blog/category/${category.slug}` },
    robots: count > 0 ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function BlogCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const store = readCmsStore();
  const category = store.categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const articles = getArticlesByCategory(slug);
  const categoryMap = Object.fromEntries(store.categories.map((c) => [c.slug, c.name]));

  const chunks: typeof articles[] = [];
  for (let i = 0; i < articles.length; i += 3) {
    chunks.push(articles.slice(i, i + 3));
  }

  return (
    <Container className="py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-xs text-ink-subtle">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/blog" className="hover:text-ink">
              Blog
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink">{category.name}</li>
        </ol>
      </nav>

      <div className="mt-4 max-w-3xl">
        <h1 className="heading-hero text-ink">{category.name}</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          {category.description}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-b border-border pb-3 text-sm">
        <Link href="/blog" className="text-ink-secondary hover:text-ink">
          All Articles
        </Link>
        {store.categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/blog/category/${cat.slug}`}
            className={
              cat.slug === slug
                ? "font-medium text-ink underline underline-offset-8"
                : "text-ink-secondary hover:text-ink"
            }
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {articles.length === 0 ? (
        <div className="mt-10 rounded-md border border-border bg-surface-elevated p-8 text-center">
          <p className="text-sm text-ink-secondary">
            No published articles in {category.name} yet.
          </p>
          <Link
            href="/blog"
            className="mt-4 inline-flex text-sm font-medium text-ink underline underline-offset-4"
          >
            Browse all articles →
          </Link>
        </div>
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

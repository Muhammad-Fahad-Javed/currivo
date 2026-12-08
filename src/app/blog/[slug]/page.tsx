import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { AdSlot } from "@/components/ads/AdSlot";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { extractToc } from "@/lib/cms/markdown";
import { getPublishedArticleBySlug, getPublishedArticles, readCmsStore } from "@/lib/cms/store";
import { absoluteUrl } from "@/lib/config";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) return {};

  const title = article.seoTitle || article.title;
  const description = article.metaDescription || article.excerpt;
  const canonical = article.canonicalUrl || `/blog/${article.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    robots: article.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: "article",
      title: `${title} | Currivo Exchange`,
      description,
      url: absoluteUrl(canonical),
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: article.ogImage || article.featuredImage ? [article.ogImage || article.featuredImage!] : undefined,
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) notFound();

  const store = readCmsStore();
  const category = store.categories.find((c) => c.slug === article.categorySlug);
  const author = store.authors.find((a) => a.id === article.authorId);
  const toc = extractToc(article.content);
  const related = getPublishedArticles()
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => (a.categorySlug === article.categorySlug ? -1 : b.categorySlug === article.categorySlug ? 1 : 0))
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription || article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    url: absoluteUrl(`/blog/${article.slug}`),
    author: {
      "@type": "Person",
      name: author?.name || "Currivo Editorial Desk",
    },
    publisher: {
      "@type": "Organization",
      name: "Currivo Exchange",
      url: absoluteUrl("/"),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
      ...(category
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: category.name,
              item: absoluteUrl(`/blog/category/${category.slug}`),
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: category ? 4 : 3,
        name: article.title,
        item: absoluteUrl(`/blog/${article.slug}`),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Container className="py-10 sm:py-16">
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
            {category && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/blog/category/${category.slug}`} className="hover:text-ink">
                    {category.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li className="truncate max-w-xs text-ink">{article.title}</li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_18rem]">
          <article className="min-w-0">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-ink-secondary">
              {category && (
                <Link
                  href={`/blog/category/${category.slug}`}
                  className="rounded border border-border bg-surface px-2.5 py-1 hover:border-ink hover:text-ink"
                >
                  {category.name}
                </Link>
              )}
              <span className="font-mono text-ink-subtle">
                {article.readingTimeMinutes} min read
              </span>
              <span className="text-ink-subtle">·</span>
              <time dateTime={article.publishedAt} className="font-mono text-ink-subtle">
                {new Date(article.publishedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
            </div>

            <h1 className="heading-hero mt-4 text-ink">
              {article.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{article.excerpt}</p>

            {article.featuredImage && (
              <figure className="mt-8 overflow-hidden rounded-xl border border-border bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.featuredImage}
                  alt={article.featuredImageAlt || article.title}
                  className="h-auto w-full object-cover"
                />
              </figure>
            )}

            <div className="mt-8 border-t border-border pt-8">
              <MarkdownRenderer content={article.content} />
            </div>

            <AdSlot id="blog-article-mid" className="my-10" />

            {article.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-surface px-3 py-1 text-xs text-ink-secondary"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {author && (
              <div className="mt-8 rounded-xl border border-border bg-surface p-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-subtle">
                  About the author
                </p>
                <p className="mt-1.5 font-display text-2xl text-ink">{author.name}</p>
                <p className="text-xs font-medium text-ink-secondary">{author.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{author.bio}</p>
              </div>
            )}
          </article>

          {/* Sidebar: TOC + Tools */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {toc.length > 0 && (
              <div className="rounded-xl border border-border bg-surface p-5">
                <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-ink-secondary">
                  In this article
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {toc.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                      <a
                        href={`#${h.id}`}
                        className="block text-ink-secondary transition-colors hover:text-ink"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="dark-section rounded-xl border border-dark-border bg-dark p-5 text-on-dark">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-muted">
                Related Tools
              </p>
              <div className="mt-3 space-y-2">
                <Link
                  href="/tools/currency-converter"
                  className="block rounded-md border border-dark-border bg-dark-card px-3.5 py-2.5 text-sm text-on-dark hover:border-on-dark-muted"
                >
                  Currency Converter →
                </Link>
                <Link
                  href="/tools/transfer-fee-calculator"
                  className="block rounded-md border border-dark-border bg-dark-card px-3.5 py-2.5 text-sm text-on-dark hover:border-on-dark-muted"
                >
                  Transfer Fee Calculator →
                </Link>
                <Link
                  href="/tools/freelancer-calculator"
                  className="block rounded-md border border-dark-border bg-dark-card px-3.5 py-2.5 text-sm text-on-dark hover:border-on-dark-muted"
                >
                  Freelancer Calculator →
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-14 border-t border-border pt-12">
            <h2 className="font-display text-3xl text-ink">Continue reading</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-ink hover:bg-bg"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                    {rel.readingTimeMinutes} min read
                  </p>
                  <h3 className="mt-2 font-display text-xl text-ink group-hover:underline">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{rel.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}

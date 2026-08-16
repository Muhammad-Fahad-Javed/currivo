import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { guides, getGuide } from "@/data/guides";
import { absoluteUrl } from "@/lib/config";
import { AdSlot } from "@/components/ads/AdSlot";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { title: `${guide.title} | Currivo`, description: guide.description, url: absoluteUrl(`/guides/${guide.slug}`) },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url: absoluteUrl(`/guides/${guide.slug}`),
    author: { "@type": "Organization", name: "Currivo" },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/guides") },
      { "@type": "ListItem", position: 3, name: guide.title, item: absoluteUrl(`/guides/${guide.slug}`) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <Container className="py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="text-xs text-ink-faint">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/guides" className="hover:text-ink">Guides</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-ink-muted">{guide.title}</li>
          </ol>
        </nav>

        <article className="mt-4 max-w-3xl">
          <h1 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">{guide.title}</h1>
          <p className="mt-3 text-lg text-ink-muted leading-relaxed">{guide.description}</p>

          <div className="mt-10 space-y-10">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl text-ink">{section.heading}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="mt-3 leading-relaxed text-ink-muted">{p}</p>
                ))}
                {section.list && (
                  <ul className="mt-3 space-y-2">
                    {section.list.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-ink-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <AdSlot id="guide-below" className="mt-12" />

          {guide.relatedTools && guide.relatedTools.length > 0 && (
            <div className="mt-12 border-t border-line pt-8">
              <h2 className="font-display text-lg text-ink">Related tools</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {guide.relatedTools.map((t) => (
                  <Link key={t.href} href={t.href} className="rounded-sm border border-line px-4 py-2 text-sm text-ink-muted transition-colors hover:border-emerald hover:text-emerald-strong">
                    {t.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </Container>
    </>
  );
}

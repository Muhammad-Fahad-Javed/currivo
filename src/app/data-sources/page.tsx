import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { getStaticPageBySlug } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getStaticPageBySlug("data-sources");
  return {
    title: page?.seoTitle || "Data Sources & Methodology — Currivo Exchange",
    description: page?.metaDescription || page?.summary,
    alternates: { canonical: "/data-sources" },
  };
}

export default function DataSourcesPage() {
  const page = getStaticPageBySlug("data-sources");

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-secondary">
          {page?.eyebrow || "Methodology"}
        </p>
        <h1 className="mt-2.5 font-display text-4xl font-normal tracking-tight text-ink sm:text-5xl">
          {page?.title || "Data Sources & Methodology"}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-ink-secondary">
          {page?.summary ||
            "Detailed documentation of where Currivo Exchange sources indicative rates, how caching works, and decimal conventions."}
        </p>

        {page?.body && (
          <div className="mt-10 border-t border-border pt-8">
            <MarkdownRenderer content={page.body} />
          </div>
        )}

        <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8 text-xs font-medium">
          <Link href="/historical-rates" className="text-ink underline underline-offset-4">
            Test ECB Historical Series →
          </Link>
          <Link href="/disclaimer" className="text-ink-secondary hover:text-ink">
            Financial Disclaimer
          </Link>
        </div>
      </div>
    </Container>
  );
}

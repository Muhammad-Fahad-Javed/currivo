import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { getStaticPageBySlug } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getStaticPageBySlug("about");
  return {
    title: page?.seoTitle || "About Currivo Exchange — Global Currency Platform",
    description: page?.metaDescription || page?.summary,
    alternates: { canonical: "/about" },
  };
}

export default function AboutPage() {
  const page = getStaticPageBySlug("about");

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-secondary">
          {page?.eyebrow || "Company"}
        </p>
        <h1 className="mt-2.5 font-display text-4xl font-normal tracking-tight text-ink sm:text-5xl">
          {page?.title || "About Currivo Exchange"}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-ink-secondary">
          {page?.summary ||
            "An independent global financial information platform providing transparent currency tools and indicative market benchmarks."}
        </p>

        {page?.body && (
          <div className="mt-10 border-t border-border pt-8">
            <MarkdownRenderer content={page.body} />
          </div>
        )}

        <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8 text-xs font-medium uppercase tracking-[0.12em]">
          <Link href="/data-sources" className="text-ink underline underline-offset-4">
            Data Sources &amp; Methodology →
          </Link>
          <Link href="/editorial-policy" className="text-ink-secondary hover:text-ink">
            Editorial Policy
          </Link>
          <Link href="/corrections-policy" className="text-ink-secondary hover:text-ink">
            Corrections Policy
          </Link>
        </div>
      </div>
    </Container>
  );
}

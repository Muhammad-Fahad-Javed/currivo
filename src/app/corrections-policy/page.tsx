import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { getStaticPageBySlug } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getStaticPageBySlug("corrections-policy");
  return {
    title: page?.seoTitle || "Corrections Policy — Currivo Exchange",
    description: page?.metaDescription || page?.summary,
    alternates: { canonical: "/corrections-policy" },
  };
}

export default function CorrectionsPolicyPage() {
  const page = getStaticPageBySlug("corrections-policy");

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-secondary">
          {page?.eyebrow || "Accountability"}
        </p>
        <h1 className="mt-2.5 font-display text-4xl font-normal tracking-tight text-ink sm:text-5xl">
          {page?.title || "Corrections Policy"}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-ink-secondary">
          {page?.summary ||
            "How readers can submit error reports and our workflow for reviewing and correcting factual or formula issues."}
        </p>

        {page?.body && (
          <div className="mt-10 border-t border-border pt-8">
            <MarkdownRenderer content={page.body} />
          </div>
        )}

        <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8 text-xs font-medium">
          <Link href="/contact" className="text-ink underline underline-offset-4">
            Submit a Correction via Contact Form →
          </Link>
        </div>
      </div>
    </Container>
  );
}

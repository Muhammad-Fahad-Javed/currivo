import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { getStaticPageBySlug } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getStaticPageBySlug("editorial-policy");
  return {
    title: page?.seoTitle || "Editorial Policy — Currivo Exchange",
    description: page?.metaDescription || page?.summary,
    alternates: { canonical: "/editorial-policy" },
  };
}

export default function EditorialPolicyPage() {
  const page = getStaticPageBySlug("editorial-policy");

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-secondary">
          {page?.eyebrow || "Governance"}
        </p>
        <h1 className="mt-2.5 font-display text-4xl font-normal tracking-tight text-ink sm:text-5xl">
          {page?.title || "Editorial Policy"}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-ink-secondary">
          {page?.summary ||
            "Our editorial standards for independent financial research, calculator formula verification, and reader transparency."}
        </p>

        {page?.body && (
          <div className="mt-10 border-t border-border pt-8">
            <MarkdownRenderer content={page.body} />
          </div>
        )}

        <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8 text-xs font-medium">
          <Link href="/corrections-policy" className="text-ink underline underline-offset-4">
            Corrections Policy →
          </Link>
          <Link href="/contact" className="text-ink-secondary hover:text-ink">
            Report an Error
          </Link>
        </div>
      </div>
    </Container>
  );
}

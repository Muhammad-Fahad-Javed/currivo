"use client";

import { useMemo, useRef, useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Article, ArticleStatus, Author, Category } from "@/lib/cms/types";
import { estimateReadingTime, extractToc } from "@/lib/cms/markdown";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";

interface ArticleEditorPanelProps {
  article: Partial<Article> | null;
  categories: Category[];
  authors: Author[];
  onSave: (article: Partial<Article>) => Promise<void>;
  onDelete?: (id: string) => Promise<void>;
  onCancel: () => void;
  saving: boolean;
}

export function ArticleEditorPanel({
  article,
  categories,
  authors,
  onSave,
  onDelete,
  onCancel,
  saving,
}: ArticleEditorPanelProps) {
  const [title, setTitle] = useState(article?.title || "");
  const [slug, setSlug] = useState(article?.slug || "");
  const [excerpt, setExcerpt] = useState(article?.excerpt || "");
  const [content, setContent] = useState(article?.content || "## Introduction\n\nWrite your article here.");
  const [categorySlug, setCategorySlug] = useState(
    article?.categorySlug || categories[0]?.slug || "currency-exchange"
  );
  const [tagsText, setTagsText] = useState((article?.tags || []).join(", "));
  const [authorId, setAuthorId] = useState(
    article?.authorId || authors[0]?.id || "editorial-desk"
  );
  const [status, setStatus] = useState<ArticleStatus>(article?.status || "draft");
  const [scheduledFor, setScheduledFor] = useState(
    article?.scheduledFor ? article.scheduledFor.slice(0, 16) : ""
  );
  const [featuredImage, setFeaturedImage] = useState(article?.featuredImage || "");
  const [featuredImageAlt, setFeaturedImageAlt] = useState(article?.featuredImageAlt || "");
  const [seoTitle, setSeoTitle] = useState(article?.seoTitle || "");
  const [metaDescription, setMetaDescription] = useState(article?.metaDescription || "");
  const [canonicalUrl, setCanonicalUrl] = useState(article?.canonicalUrl || "");
  const [ogImage, setOgImage] = useState(article?.ogImage || "");
  const [focusKeyword, setFocusKeyword] = useState(article?.focusKeyword || "");
  const [noindex, setNoindex] = useState(Boolean(article?.noindex));
  const [preview, setPreview] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function insertSnippet(snippet: string) {
    const el = textareaRef.current;
    if (!el) {
      setContent((prev) => `${prev}\n${snippet}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = content.slice(0, start) + snippet + content.slice(end);
    setContent(next);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    }, 0);
  }

  const toc = useMemo(() => extractToc(content), [content]);
  const readTime = useMemo(() => estimateReadingTime(content), [content]);

  const diagnostics = useMemo(() => {
    const warnings: string[] = [];
    const effTitle = (seoTitle || title).trim();
    const effDesc = (metaDescription || excerpt).trim();
    if (effTitle.length < 30 || effTitle.length > 65) {
      warnings.push(`SEO title is ${effTitle.length} chars (recommended 30–65).`);
    }
    if (effDesc.length < 90 || effDesc.length > 165) {
      warnings.push(`Meta description is ${effDesc.length} chars (recommended 90–165).`);
    }
    if (featuredImage && !featuredImageAlt.trim()) {
      warnings.push("Featured image needs descriptive alt text.");
    }
    if (focusKeyword.trim()) {
      const fk = focusKeyword.trim().toLowerCase();
      if (!effTitle.toLowerCase().includes(fk) && !content.toLowerCase().includes(fk)) {
        warnings.push(`Focus keyword "${focusKeyword}" does not appear in title or body yet.`);
      }
    }
    return warnings;
  }, [seoTitle, title, metaDescription, excerpt, featuredImage, featuredImageAlt, focusKeyword, content]);

  function buildPayload(nextStatus?: ArticleStatus): Partial<Article> {
    return {
      id: article?.id,
      title,
      slug:
        slug ||
        title
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9-]+/g, "-")
          .replace(/^-+|-+$/g, ""),
      excerpt,
      content,
      categorySlug,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      authorId,
      status: nextStatus || status,
      scheduledFor: (nextStatus || status) === "scheduled" ? scheduledFor : undefined,
      featuredImage: featuredImage || undefined,
      featuredImageAlt: featuredImageAlt || undefined,
      seoTitle: seoTitle || undefined,
      metaDescription: metaDescription || undefined,
      canonicalUrl: canonicalUrl || undefined,
      ogImage: ogImage || undefined,
      focusKeyword: focusKeyword || undefined,
      noindex,
    };
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <h2 className="font-display text-2xl text-ink">
            {article?.id ? "Edit Article" : "New Article"}
          </h2>
          <p className="font-mono text-xs text-ink-subtle">
            Estimated {readTime} min read · {toc.length} headings in TOC
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreview((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-ink"
          >
            {preview ? <Pencil className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{preview ? "Edit Markdown" : "Preview"}</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => onSave(buildPayload("draft"))}
            className="rounded-md border border-border bg-bg px-3.5 py-1.5 text-xs font-medium text-ink hover:border-ink disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => onSave(buildPayload(status === "scheduled" ? "scheduled" : "published"))}
            className="rounded-md bg-dark px-4 py-1.5 text-xs font-medium text-on-dark hover:bg-dark/85 disabled:opacity-50"
          >
            {status === "scheduled" ? "Schedule" : "Publish"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md px-3 py-1.5 text-xs text-ink-secondary hover:text-ink"
          >
            Cancel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem]">
        {/* Main Editor / Preview */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium uppercase tracking-wider text-ink-secondary">
                Title
              </span>
              <input
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!article?.id && !slug) {
                    setSlug(
                      e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9\s-]+/g, "")
                        .trim()
                        .replace(/\s+/g, "-")
                    );
                  }
                }}
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-ink focus:bg-bg"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium uppercase tracking-wider text-ink-secondary">
                URL Slug (/blog/…)
              </span>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-ink outline-none focus:border-ink focus:bg-bg"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium uppercase tracking-wider text-ink-secondary">
              Excerpt
            </span>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-ink focus:bg-bg"
            />
          </label>

          {!preview ? (
            <div className="overflow-hidden rounded-xl border border-border bg-bg">
              <div className="flex flex-wrap gap-1 border-b border-border bg-surface px-3 py-2">
                {[
                  { label: "H2", snip: "\n## Heading\n" },
                  { label: "H3", snip: "\n### Subheading\n" },
                  { label: "Bold", snip: "**bold text**" },
                  { label: "Italic", snip: "*italic*" },
                  { label: "List", snip: "\n- Item one\n- Item two\n" },
                  { label: "1. List", snip: "\n1. First step\n2. Second step\n" },
                  { label: "Quote", snip: "\n> Key takeaway here.\n" },
                  { label: "Link", snip: "[Anchor text](/tools/currency-converter)" },
                  { label: "Image", snip: "\n![Descriptive alt](/uploads/image.png)\n" },
                  {
                    label: "Table",
                    snip: "\n| Column A | Column B |\n|---|---|\n| Value 1 | Value 2 |\n",
                  },
                  { label: "Code", snip: "\n```\nFormula = A × B\n```\n" },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={() => insertSnippet(btn.snip)}
                    className="rounded border border-border bg-bg px-2 py-1 font-mono text-[11px] text-ink hover:border-ink"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
              <textarea
                ref={textareaRef}
                rows={18}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full resize-y bg-bg p-4 font-mono text-sm leading-relaxed text-ink outline-none"
              />
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-bg p-6">
              <h1 className="font-display text-3xl text-ink">{title || "Untitled"}</h1>
              <p className="mt-2 text-sm text-ink-secondary">{excerpt}</p>
              <div className="mt-6 border-t border-border pt-6">
                <MarkdownRenderer content={content} />
              </div>
            </div>
          )}
        </div>

        {/* Right Metadata & SEO Sidebar */}
        <aside className="space-y-5">
          <div className="space-y-3 rounded-xl border border-border bg-surface p-4">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-secondary">
              Publishing
            </p>
            <label className="block">
              <span className="text-xs text-ink-secondary">Status</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ArticleStatus)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </label>

            {status === "scheduled" && (
              <label className="block">
                <span className="text-xs text-ink-secondary">Publish date &amp; time</span>
                <input
                  type="datetime-local"
                  value={scheduledFor}
                  onChange={(e) => setScheduledFor(e.target.value)}
                  className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-xs text-ink"
                />
              </label>
            )}

            <label className="block">
              <span className="text-xs text-ink-secondary">Category</span>
              <select
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink"
              >
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-xs text-ink-secondary">Author</span>
              <select
                value={authorId}
                onChange={(e) => setAuthorId(e.target.value)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink"
              >
                {authors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-xs text-ink-secondary">Tags (comma-separated)</span>
              <input
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="USD to PKR, Remittances"
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-xs text-ink"
              />
            </label>

            <label className="block">
              <span className="text-xs text-ink-secondary">Featured image URL</span>
              <input
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="/uploads/..."
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-xs text-ink"
              />
            </label>

            <label className="block">
              <span className="text-xs text-ink-secondary">Featured image alt text</span>
              <input
                value={featuredImageAlt}
                onChange={(e) => setFeaturedImageAlt(e.target.value)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-xs text-ink"
              />
            </label>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-surface p-4">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-secondary">
              SEO &amp; Indexing
            </p>
            <label className="block">
              <span className="text-xs text-ink-secondary">SEO title</span>
              <input
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-xs text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs text-ink-secondary">Meta description</span>
              <textarea
                rows={3}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-xs text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs text-ink-secondary">Canonical URL override</span>
              <input
                value={canonicalUrl}
                onChange={(e) => setCanonicalUrl(e.target.value)}
                placeholder="/blog/..."
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-xs text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs text-ink-secondary">Open Graph image URL</span>
              <input
                value={ogImage}
                onChange={(e) => setOgImage(e.target.value)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-xs text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs text-ink-secondary">
                Editorial focus topic (guidance only)
              </span>
              <input
                value={focusKeyword}
                onChange={(e) => setFocusKeyword(e.target.value)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-xs text-ink"
              />
            </label>
            <label className="flex items-center gap-2 text-xs text-ink">
              <input
                type="checkbox"
                checked={noindex}
                onChange={(e) => setNoindex(e.target.checked)}
              />
              <span>Noindex (exclude from sitemap &amp; search)</span>
            </label>

            {diagnostics.length > 0 && (
              <div className="space-y-1 rounded-lg border border-border bg-bg p-3 text-[11px] text-ink-secondary">
                <p className="font-semibold text-ink">Editorial Checks:</p>
                {diagnostics.map((w) => (
                  <p key={w}>• {w}</p>
                ))}
              </div>
            )}
          </div>

          {article?.id && onDelete && (
            <div className="rounded-xl border border-negative/30 bg-negative-tint p-4">
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="flex w-full items-center justify-center gap-1.5 text-xs font-medium text-negative"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete article</span>
                </button>
              ) : (
                <div className="space-y-2 text-xs">
                  <p className="font-medium text-negative">Confirm permanent deletion?</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onDelete(article.id!)}
                      className="flex-1 rounded bg-negative px-3 py-1.5 font-medium text-white"
                    >
                      Yes, delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="flex-1 rounded border border-border bg-bg px-3 py-1.5 text-ink"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

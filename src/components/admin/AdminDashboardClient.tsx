"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Calculator,
  FileText,
  FolderOpen,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  LayoutDashboard,
  Link2,
  LogOut,
  Plus,
  ScrollText,
  Settings,
  Shield,
  Sliders,
} from "lucide-react";
import type { AdminSession } from "@/lib/auth/session";
import type {
  Article,
  CmsStoreData,
  FaqItem,
  HomepagePairConfig,
  NavItem,
  RedirectRule,
  StaticPageEntry,
  ToolOverride,
} from "@/lib/cms/types";
import { FINANCIAL_TOOLS } from "@/lib/tools/registry";
import { ArticleEditorPanel } from "@/components/admin/ArticleEditorPanel";

type TabId =
  | "overview"
  | "articles"
  | "categories"
  | "media"
  | "homepage"
  | "tools"
  | "faqs"
  | "pages"
  | "redirects"
  | "users"
  | "settings"
  | "audit";

export function AdminDashboardClient({
  initialStore,
  session,
  indexedUrlCount,
}: {
  initialStore: CmsStoreData;
  session: AdminSession;
  indexedUrlCount: number;
}) {
  const router = useRouter();
  const [store, setStore] = useState<CmsStoreData>(initialStore);
  const [tab, setTab] = useState<TabId>("overview");
  const [editingArticle, setEditingArticle] = useState<Partial<Article> | null>(null);
  const [articleFilter, setArticleFilter] = useState<"all" | "published" | "draft" | "scheduled">("all");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ tone: "ok" | "err"; text: string } | null>(null);

  // Local editable states for sub-modules
  const [catName, setCatName] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catDesc, setCatDesc] = useState("");
  const [mediaAlt, setMediaAlt] = useState("");
  const [faqsDraft, setFaqsDraft] = useState<FaqItem[]>(store.faqs);
  const [navDraft, setNavDraft] = useState<NavItem[]>(store.navigation);
  const [homepageDraft, setHomepageDraft] = useState(store.homepage);
  const [pairsDraft, setPairsDraft] = useState<HomepagePairConfig[]>(store.homepagePairs || []);
  const [toolsDraft, setToolsDraft] = useState<Record<string, ToolOverride>>(store.toolOverrides || {});
  const [selectedPageSlug, setSelectedPageSlug] = useState(store.staticPages[0]?.slug || "about");
  const [redirectsDraft, setRedirectsDraft] = useState<RedirectRule[]>(store.redirects);
  const [settingsDraft, setSettingsDraft] = useState(store.settings);
  const [usersDraft, setUsersDraft] = useState(store.users);

  const isAdmin = session.role === "admin";

  async function apiAction(action: string, payload: Record<string, unknown>, okMessage: string) {
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, payload }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setNotice({ tone: "err", text: json.error || "Action failed." });
        return false;
      }
      setStore(json.data);
      setFaqsDraft(json.data.faqs);
      setNavDraft(json.data.navigation);
      setHomepageDraft(json.data.homepage);
      setPairsDraft(json.data.homepagePairs || []);
      setToolsDraft(json.data.toolOverrides || {});
      setRedirectsDraft(json.data.redirects);
      setSettingsDraft(json.data.settings);
      setUsersDraft(json.data.users);
      setNotice({ tone: "ok", text: okMessage });
      router.refresh();
      return true;
    } catch {
      setNotice({ tone: "err", text: "Network error while saving." });
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleMediaUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSaving(true);
    setNotice(null);
    const form = new FormData();
    form.append("file", file);
    form.append("alt", mediaAlt || file.name);
    try {
      const res = await fetch("/api/admin/media", { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setNotice({ tone: "err", text: json.error || "Upload failed." });
      } else {
        setStore(json.data);
        setMediaAlt("");
        setNotice({ tone: "ok", text: `Uploaded ${json.url}` });
      }
    } catch {
      setNotice({ tone: "err", text: "Upload failed." });
    } finally {
      setSaving(false);
      e.target.value = "";
    }
  }

  async function handleMediaDelete(id: string) {
    setSaving(true);
    const res = await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const json = await res.json();
    if (res.ok && json.ok) {
      setStore(json.data);
      setNotice({ tone: "ok", text: "Media removed." });
    } else {
      setNotice({ tone: "err", text: json.error || "Failed to delete media." });
    }
    setSaving(false);
  }

  const publishedCount = store.articles.filter((a) => a.status === "published").length;
  const draftCount = store.articles.filter((a) => a.status === "draft").length;
  const scheduledCount = store.articles.filter((a) => a.status === "scheduled").length;

  const filteredArticles = store.articles.filter((a) =>
    articleFilter === "all" ? true : a.status === articleFilter
  );

  const selectedStaticPage: StaticPageEntry | undefined = store.staticPages.find(
    (p) => p.slug === selectedPageSlug
  );

  const [pageDraft, setPageDraft] = useState<StaticPageEntry | undefined>(selectedStaticPage);

  function selectStaticPage(slug: string) {
    setSelectedPageSlug(slug);
    setPageDraft(store.staticPages.find((p) => p.slug === slug));
  }

  const navButtons: { id: TabId; label: string; icon: React.ReactNode; adminOnly?: boolean }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: "articles", label: "Articles", icon: <FileText className="h-4 w-4" /> },
    { id: "categories", label: "Categories", icon: <FolderOpen className="h-4 w-4" /> },
    { id: "media", label: "Media Library", icon: <ImageIcon className="h-4 w-4" /> },
    { id: "homepage", label: "Homepage & Nav", icon: <Globe className="h-4 w-4" /> },
    { id: "tools", label: "Financial Tools", icon: <Calculator className="h-4 w-4" /> },
    { id: "faqs", label: "FAQs", icon: <HelpCircle className="h-4 w-4" /> },
    { id: "pages", label: "Static Pages", icon: <ScrollText className="h-4 w-4" /> },
    { id: "redirects", label: "Redirects", icon: <Link2 className="h-4 w-4" />, adminOnly: true },
    { id: "users", label: "Users & Roles", icon: <Shield className="h-4 w-4" />, adminOnly: true },
    { id: "settings", label: "Site Settings", icon: <Settings className="h-4 w-4" />, adminOnly: true },
    { id: "audit", label: "Audit Logs", icon: <Sliders className="h-4 w-4" />, adminOnly: true },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-secondary">
            Currivo Exchange CMS · {session.role.toUpperCase()}
          </p>
          <h1 className="mt-1 font-display text-3xl text-ink sm:text-4xl">
            Content &amp; SEO Administration
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-xs text-ink-subtle sm:inline">
            {session.email}
          </span>
          <Link
            href="/"
            className="rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-ink"
          >
            View live site ↗
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-ink hover:text-ink"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </div>

      {notice && (
        <div
          role="status"
          className={`mt-5 rounded-lg border px-4 py-3 text-sm ${
            notice.tone === "ok"
              ? "border-border bg-surface text-ink"
              : "border-negative/30 bg-negative-tint text-negative"
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[14.5rem_1fr]">
        {/* Sidebar */}
        <aside>
          <nav aria-label="Admin sections" className="flex flex-wrap gap-1 lg:flex-col">
            {navButtons
              .filter((b) => !b.adminOnly || isAdmin)
              .map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setTab(b.id);
                    setEditingArticle(null);
                  }}
                  className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    tab === b.id
                      ? "bg-dark text-on-dark"
                      : "text-ink-secondary hover:bg-surface hover:text-ink"
                  }`}
                >
                  {b.icon}
                  <span>{b.label}</span>
                </button>
              ))}
          </nav>
        </aside>

        {/* Main Workspace */}
        <div className="min-w-0">
          {tab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <MetricCard label="Published Articles" value={String(publishedCount)} />
                <MetricCard label="Draft Articles" value={String(draftCount)} />
                <MetricCard label="Scheduled" value={String(scheduledCount)} />
                <MetricCard label="Indexed Sitemap URLs" value={String(indexedUrlCount)} dark />
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-border bg-bg p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl text-ink">Recent Articles</h2>
                    <button
                      type="button"
                      onClick={() => {
                        setTab("articles");
                        setEditingArticle({});
                      }}
                      className="inline-flex items-center gap-1 rounded-md bg-dark px-3 py-1.5 text-xs font-medium text-on-dark"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>New Article</span>
                    </button>
                  </div>
                  <ul className="mt-4 divide-y divide-border text-sm">
                    {store.articles.slice(0, 5).map((a) => (
                      <li key={a.id} className="flex items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">{a.title}</p>
                          <p className="font-mono text-[11px] text-ink-subtle">
                            {a.status} · {new Date(a.updatedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setTab("articles");
                            setEditingArticle(a);
                          }}
                          className="shrink-0 text-xs font-medium text-ink underline"
                        >
                          Edit
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-border bg-surface p-6">
                  <h2 className="font-display text-2xl text-ink">Recent Audit Activity</h2>
                  <ul className="mt-4 divide-y divide-border text-xs">
                    {store.auditLogs.slice(0, 6).map((log) => (
                      <li key={log.id} className="py-2.5">
                        <div className="flex items-center justify-between font-mono text-ink-subtle">
                          <span>{log.action}</span>
                          <span>{new Date(log.timestamp).toLocaleString()}</span>
                        </div>
                        <p className="mt-0.5 text-ink-secondary">{log.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {tab === "articles" && !editingArticle && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-1.5 rounded-lg border border-border bg-surface p-1">
                  {(["all", "published", "draft", "scheduled"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setArticleFilter(f)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${
                        articleFilter === f ? "bg-dark text-on-dark" : "text-ink-secondary"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setEditingArticle({})}
                  className="inline-flex items-center gap-1.5 rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Write Article</span>
                </button>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-bg">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-surface text-[11px] uppercase tracking-wider text-ink-secondary">
                      <th className="px-4 py-3 font-medium">Title</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="hidden px-4 py-3 font-medium sm:table-cell">Category</th>
                      <th className="px-4 py-3 text-right font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredArticles.map((a) => (
                      <tr key={a.id}>
                        <td className="px-4 py-3.5">
                          <p className="font-medium text-ink">{a.title}</p>
                          <p className="font-mono text-xs text-ink-subtle">/blog/{a.slug}</p>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] uppercase text-ink">
                            {a.status}
                          </span>
                        </td>
                        <td className="hidden px-4 py-3.5 text-xs text-ink-secondary sm:table-cell">
                          {a.categorySlug}
                        </td>
                        <td className="px-4 py-3.5 text-right space-x-3">
                          {a.status === "published" && (
                            <Link
                              href={`/blog/${a.slug}`}
                              className="text-xs text-ink-secondary hover:text-ink"
                            >
                              View ↗
                            </Link>
                          )}
                          <button
                            type="button"
                            onClick={() => setEditingArticle(a)}
                            className="text-xs font-medium text-ink underline"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "articles" && editingArticle && (
            <ArticleEditorPanel
              article={editingArticle}
              categories={store.categories}
              authors={store.authors}
              saving={saving}
              onCancel={() => setEditingArticle(null)}
              onSave={async (payload) => {
                const ok = await apiAction("save_article", payload as Record<string, unknown>, "Article saved.");
                if (ok) setEditingArticle(null);
              }}
              onDelete={async (id) => {
                const ok = await apiAction("delete_article", { id }, "Article deleted.");
                if (ok) setEditingArticle(null);
              }}
            />
          )}

          {tab === "categories" && (
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-surface p-5">
                <h2 className="font-display text-2xl text-ink">Add or Update Category</h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="Category name"
                    className="rounded-md border border-border bg-bg px-3 py-2 text-sm"
                  />
                  <input
                    value={catSlug}
                    onChange={(e) => setCatSlug(e.target.value)}
                    placeholder="slug (optional)"
                    className="rounded-md border border-border bg-bg px-3 py-2 font-mono text-sm"
                  />
                  <input
                    value={catDesc}
                    onChange={(e) => setCatDesc(e.target.value)}
                    placeholder="Short description"
                    className="rounded-md border border-border bg-bg px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="button"
                  disabled={saving || !catName.trim()}
                  onClick={async () => {
                    const ok = await apiAction(
                      "save_category",
                      { name: catName, slug: catSlug || catName, description: catDesc },
                      "Category saved."
                    );
                    if (ok) {
                      setCatName("");
                      setCatSlug("");
                      setCatDesc("");
                    }
                  }}
                  className="mt-4 rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark disabled:opacity-50"
                >
                  Save Category
                </button>
              </div>

              <div className="divide-y divide-border rounded-xl border border-border bg-bg">
                {store.categories.map((c) => (
                  <div key={c.slug} className="flex items-center justify-between gap-4 p-4">
                    <div>
                      <p className="font-medium text-ink">{c.name}</p>
                      <p className="font-mono text-xs text-ink-subtle">/blog/category/{c.slug}</p>
                      <p className="mt-1 text-xs text-ink-secondary">{c.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => apiAction("delete_category", { slug: c.slug }, "Category deleted.")}
                      className="text-xs text-negative hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "media" && (
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-surface p-5">
                <h2 className="font-display text-2xl text-ink">Upload Image (PNG / JPEG / WebP)</h2>
                <p className="mt-1 text-xs text-ink-secondary">
                  Max 2 MB. Validated server-side by MIME type and binary header.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <input
                    value={mediaAlt}
                    onChange={(e) => setMediaAlt(e.target.value)}
                    placeholder="Descriptive alt text"
                    className="rounded-md border border-border bg-bg px-3 py-2 text-sm"
                  />
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleMediaUpload}
                    disabled={saving}
                    className="text-xs text-ink-secondary"
                  />
                </div>
              </div>

              {store.media.length === 0 ? (
                <p className="text-sm text-ink-subtle">No uploaded media assets yet.</p>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {store.media.map((m) => (
                    <div key={m.id} className="overflow-hidden rounded-xl border border-border bg-bg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={m.url} alt={m.alt} className="h-40 w-full object-cover" />
                      <div className="p-3 text-xs">
                        <p className="truncate font-medium text-ink">{m.alt}</p>
                        <p className="mt-0.5 truncate font-mono text-ink-subtle">{m.url}</p>
                        <button
                          type="button"
                          onClick={() => handleMediaDelete(m.id)}
                          className="mt-2 text-negative hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "homepage" && (
            <div className="space-y-8">
              <div className="space-y-4 rounded-xl border border-border bg-bg p-6">
                <h2 className="font-display text-2xl text-ink">Homepage Hero &amp; Trust Copy</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <InputRow
                    label="Hero Eyebrow"
                    value={homepageDraft.heroEyebrow}
                    onChange={(v) => setHomepageDraft({ ...homepageDraft, heroEyebrow: v })}
                  />
                  <InputRow
                    label="Hero Headline"
                    value={homepageDraft.heroTitle}
                    onChange={(v) => setHomepageDraft({ ...homepageDraft, heroTitle: v })}
                  />
                </div>
                <InputRow
                  label="Hero Subtitle"
                  value={homepageDraft.heroSubtitle}
                  onChange={(v) => setHomepageDraft({ ...homepageDraft, heroSubtitle: v })}
                />
                <InputRow
                  label="Trust Statement"
                  value={homepageDraft.trustStatement}
                  onChange={(v) => setHomepageDraft({ ...homepageDraft, trustStatement: v })}
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <InputRow
                    label="Primary CTA Label"
                    value={homepageDraft.heroPrimaryLabel}
                    onChange={(v) => setHomepageDraft({ ...homepageDraft, heroPrimaryLabel: v })}
                  />
                  <InputRow
                    label="Primary CTA Link"
                    value={homepageDraft.heroPrimaryHref}
                    onChange={(v) => setHomepageDraft({ ...homepageDraft, heroPrimaryHref: v })}
                  />
                  <InputRow
                    label="Secondary Link Label"
                    value={homepageDraft.heroSecondaryLabel}
                    onChange={(v) => setHomepageDraft({ ...homepageDraft, heroSecondaryLabel: v })}
                  />
                  <InputRow
                    label="Secondary Link URL"
                    value={homepageDraft.heroSecondaryHref}
                    onChange={(v) => setHomepageDraft({ ...homepageDraft, heroSecondaryHref: v })}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-6">
                  <label className="flex items-center gap-2 text-xs font-medium text-ink">
                    <input
                      type="checkbox"
                      checked={homepageDraft.heroShowEarth ?? true}
                      onChange={(e) => setHomepageDraft({ ...homepageDraft, heroShowEarth: e.target.checked })}
                    />
                    <span>Show 3D Rotating Earth in Hero</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-medium text-ink">
                    <span>Default Converter Amount:</span>
                    <input
                      type="number"
                      value={homepageDraft.defaultAmount || 1000}
                      onChange={(e) => setHomepageDraft({ ...homepageDraft, defaultAmount: Number(e.target.value) || 1000 })}
                      className="w-28 rounded border border-border bg-surface px-2.5 py-1.5 font-mono text-xs"
                    />
                  </label>
                </div>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    apiAction("save_homepage", homepageDraft as unknown as Record<string, unknown>, "Homepage updated.")
                  }
                  className="rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark"
                >
                  Save Homepage Content
                </button>
              </div>

              <div className="space-y-4 rounded-xl border border-border bg-bg p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl text-ink">Homepage Popular Currency Pairs</h2>
                  <button
                    type="button"
                    onClick={() => setPairsDraft([...pairsDraft, { base: "USD", quote: "EUR" }])}
                    className="rounded-md border border-border px-3 py-1.5 text-xs font-medium"
                  >
                    + Add Pair
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {pairsDraft.map((p, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 rounded-lg border border-border bg-surface p-2">
                      <input
                        maxLength={3}
                        value={p.base}
                        onChange={(e) => {
                          const next = [...pairsDraft];
                          next[idx] = { ...p, base: e.target.value.toUpperCase() };
                          setPairsDraft(next);
                        }}
                        className="w-14 rounded border border-border bg-bg px-2 py-1 font-mono text-xs uppercase"
                      />
                      <span className="text-xs text-ink-subtle">→</span>
                      <input
                        maxLength={3}
                        value={p.quote}
                        onChange={(e) => {
                          const next = [...pairsDraft];
                          next[idx] = { ...p, quote: e.target.value.toUpperCase() };
                          setPairsDraft(next);
                        }}
                        className="w-14 rounded border border-border bg-bg px-2 py-1 font-mono text-xs uppercase"
                      />
                      <button
                        type="button"
                        onClick={() => setPairsDraft(pairsDraft.filter((_, i) => i !== idx))}
                        className="ml-auto px-1.5 text-xs text-negative"
                        aria-label="Remove pair"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => apiAction("save_homepage_pairs", { pairs: pairsDraft }, "Homepage currency pairs saved.")}
                  className="rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark"
                >
                  Save Currency Pairs
                </button>
              </div>

              {isAdmin && (
                <div className="space-y-4 rounded-xl border border-border bg-bg p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl text-ink">Primary Navigation Links</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setNavDraft([
                          ...navDraft,
                          {
                            id: `nav-${Date.now()}`,
                            label: "New Link",
                            href: "/tools",
                            order: navDraft.length + 1,
                            visible: true,
                          },
                        ])
                      }
                      className="rounded-md border border-border px-3 py-1.5 text-xs font-medium"
                    >
                      + Add Link
                    </button>
                  </div>
                  <div className="space-y-3">
                    {navDraft.map((item, idx) => (
                      <div key={item.id} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_5rem_auto] sm:items-center">
                        <input
                          value={item.label}
                          onChange={(e) => {
                            const next = [...navDraft];
                            next[idx] = { ...item, label: e.target.value };
                            setNavDraft(next);
                          }}
                          className="rounded-md border border-border bg-surface px-3 py-2 text-xs"
                        />
                        <input
                          value={item.href}
                          onChange={(e) => {
                            const next = [...navDraft];
                            next[idx] = { ...item, href: e.target.value };
                            setNavDraft(next);
                          }}
                          className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs"
                        />
                        <input
                          type="number"
                          value={item.order}
                          onChange={(e) => {
                            const next = [...navDraft];
                            next[idx] = { ...item, order: Number(e.target.value) };
                            setNavDraft(next);
                          }}
                          className="rounded-md border border-border bg-surface px-2 py-2 font-mono text-xs"
                        />
                        <label className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={item.visible}
                            onChange={(e) => {
                              const next = [...navDraft];
                              next[idx] = { ...item, visible: e.target.checked };
                              setNavDraft(next);
                            }}
                          />
                          <span>Visible</span>
                        </label>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => apiAction("save_navigation", { navigation: navDraft }, "Navigation updated.")}
                    className="rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark"
                  >
                    Save Navigation
                  </button>
                </div>
              )}
            </div>
          )}

          {tab === "tools" && (
            <div className="space-y-4 rounded-xl border border-border bg-bg p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl text-ink">Financial Tools &amp; Card Colors</h2>
                  <p className="text-xs text-ink-secondary">
                    Customize tool titles, descriptions, card backgrounds, accent colors, and visibility across the site.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    apiAction("save_tool_overrides", { toolOverrides: toolsDraft }, "Financial tool settings saved.")
                  }
                  className="rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark"
                >
                  Save All Tool Changes
                </button>
              </div>

              <div className="space-y-3">
                {FINANCIAL_TOOLS.map((tool) => {
                  const ov = toolsDraft[tool.slug] || { slug: tool.slug };
                  const updateTool = (patch: Partial<ToolOverride>) =>
                    setToolsDraft({
                      ...toolsDraft,
                      [tool.slug]: { ...ov, slug: tool.slug, ...patch },
                    });

                  return (
                    <div key={tool.slug} className="rounded-lg border border-border bg-surface p-4">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <InputRow
                          label={`Title (/tools/${tool.slug})`}
                          value={ov.title ?? tool.title}
                          onChange={(v) => updateTool({ title: v })}
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <InputRow
                            label="Card Bg Hex"
                            value={ov.cardBg ?? tool.cardBg}
                            onChange={(v) => updateTool({ cardBg: v })}
                          />
                          <InputRow
                            label="Accent Hex"
                            value={ov.accentColor ?? tool.accentColor}
                            onChange={(v) => updateTool({ accentColor: v })}
                          />
                        </div>
                      </div>
                      <label className="mt-3 block">
                        <span className="text-xs font-medium text-ink-secondary">Description</span>
                        <input
                          value={ov.description ?? tool.description}
                          onChange={(e) => updateTool({ description: e.target.value })}
                          className="mt-1 w-full rounded border border-border bg-bg px-3 py-1.5 text-xs"
                        />
                      </label>
                      <label className="mt-2.5 inline-flex items-center gap-2 text-xs">
                        <input
                          type="checkbox"
                          checked={ov.visible !== false}
                          onChange={(e) => updateTool({ visible: e.target.checked })}
                        />
                        <span>Show on Homepage grid</span>
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "faqs" && (
            <div className="space-y-4 rounded-xl border border-border bg-bg p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl text-ink">Homepage FAQ Management</h2>
                <button
                  type="button"
                  onClick={() =>
                    setFaqsDraft([
                      ...faqsDraft,
                      {
                        id: `faq-${Date.now()}`,
                        question: "New question",
                        answer: "Clear answer.",
                        order: faqsDraft.length + 1,
                        published: true,
                      },
                    ])
                  }
                  className="rounded-md border border-border px-3 py-1.5 text-xs font-medium"
                >
                  + Add FAQ
                </button>
              </div>
              <div className="space-y-4">
                {faqsDraft.map((f, idx) => (
                  <div key={f.id} className="space-y-2 rounded-lg border border-border bg-surface p-4">
                    <input
                      value={f.question}
                      onChange={(e) => {
                        const next = [...faqsDraft];
                        next[idx] = { ...f, question: e.target.value };
                        setFaqsDraft(next);
                      }}
                      className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm font-medium"
                    />
                    <textarea
                      rows={2}
                      value={f.answer}
                      onChange={(e) => {
                        const next = [...faqsDraft];
                        next[idx] = { ...f, answer: e.target.value };
                        setFaqsDraft(next);
                      }}
                      className="w-full rounded-md border border-border bg-bg px-3 py-2 text-xs"
                    />
                    <div className="flex items-center justify-between text-xs">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={f.published}
                          onChange={(e) => {
                            const next = [...faqsDraft];
                            next[idx] = { ...f, published: e.target.checked };
                            setFaqsDraft(next);
                          }}
                        />
                        <span>Published</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setFaqsDraft(faqsDraft.filter((x) => x.id !== f.id))}
                        className="text-negative hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => apiAction("save_faqs", { faqs: faqsDraft }, "FAQs updated.")}
                className="rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark"
              >
                Save FAQs
              </button>
            </div>
          )}

          {tab === "pages" && (
            <div className="space-y-4 rounded-xl border border-border bg-bg p-6">
              <div className="flex flex-wrap gap-2">
                {store.staticPages.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => selectStaticPage(p.slug)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                      selectedPageSlug === p.slug ? "border-ink bg-dark text-on-dark" : "border-border bg-surface"
                    }`}
                  >
                    /{p.slug}
                  </button>
                ))}
              </div>

              {pageDraft && (
                <div className="space-y-4 border-t border-border pt-4">
                  <InputRow
                    label="Page Title"
                    value={pageDraft.title}
                    onChange={(v) => setPageDraft({ ...pageDraft, title: v })}
                  />
                  <InputRow
                    label="Summary"
                    value={pageDraft.summary}
                    onChange={(v) => setPageDraft({ ...pageDraft, summary: v })}
                  />
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-wider text-ink-secondary">
                      Body (Markdown)
                    </span>
                    <textarea
                      rows={12}
                      value={pageDraft.body}
                      onChange={(e) => setPageDraft({ ...pageDraft, body: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-border bg-surface p-3 font-mono text-xs"
                    />
                  </label>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() =>
                      apiAction(
                        "save_static_page",
                        pageDraft as unknown as Record<string, unknown>,
                        `Updated /${pageDraft.slug}`
                      )
                    }
                    className="rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark"
                  >
                    Save Page
                  </button>
                </div>
              )}
            </div>
          )}

          {tab === "redirects" && isAdmin && (
            <div className="space-y-4 rounded-xl border border-border bg-bg p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl text-ink">Redirect Management</h2>
                <button
                  type="button"
                  onClick={() =>
                    setRedirectsDraft([
                      ...redirectsDraft,
                      {
                        id: `red-${Date.now()}`,
                        from: "/old-path",
                        to: "/tools",
                        permanent: true,
                        createdAt: new Date().toISOString(),
                      },
                    ])
                  }
                  className="rounded-md border border-border px-3 py-1.5 text-xs font-medium"
                >
                  + Add Redirect
                </button>
              </div>
              <div className="space-y-2.5">
                {redirectsDraft.map((r, idx) => (
                  <div key={r.id} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-center">
                    <input
                      value={r.from}
                      onChange={(e) => {
                        const next = [...redirectsDraft];
                        next[idx] = { ...r, from: e.target.value };
                        setRedirectsDraft(next);
                      }}
                      className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs"
                    />
                    <input
                      value={r.to}
                      onChange={(e) => {
                        const next = [...redirectsDraft];
                        next[idx] = { ...r, to: e.target.value };
                        setRedirectsDraft(next);
                      }}
                      className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs"
                    />
                    <label className="flex items-center gap-1.5 text-xs">
                      <input
                        type="checkbox"
                        checked={r.permanent}
                        onChange={(e) => {
                          const next = [...redirectsDraft];
                          next[idx] = { ...r, permanent: e.target.checked };
                          setRedirectsDraft(next);
                        }}
                      />
                      <span>308</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setRedirectsDraft(redirectsDraft.filter((x) => x.id !== r.id))}
                      className="text-xs text-negative hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => apiAction("save_redirects", { redirects: redirectsDraft }, "Redirects saved.")}
                className="rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark"
              >
                Save Redirects
              </button>
            </div>
          )}

          {tab === "users" && isAdmin && (
            <div className="space-y-4 rounded-xl border border-border bg-bg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl text-ink">Users &amp; Role-Based Access</h2>
                  <p className="text-xs text-ink-secondary">
                    Environment credentials (ADMIN_PASSWORD / EDITOR_PASSWORD) enforce server login.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setUsersDraft([
                      ...usersDraft,
                      {
                        id: `usr-${Date.now()}`,
                        email: "editor@currivo.local",
                        name: "Editorial Contributor",
                        role: "editor",
                        active: true,
                        createdAt: new Date().toISOString(),
                      },
                    ])
                  }
                  className="rounded-md border border-border px-3 py-1.5 text-xs font-medium"
                >
                  + Add Roster Entry
                </button>
              </div>
              <div className="space-y-2.5">
                {usersDraft.map((u, idx) => (
                  <div key={u.id} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_8rem_auto] sm:items-center">
                    <input
                      value={u.name}
                      onChange={(e) => {
                        const next = [...usersDraft];
                        next[idx] = { ...u, name: e.target.value };
                        setUsersDraft(next);
                      }}
                      className="rounded-md border border-border bg-surface px-3 py-2 text-xs"
                    />
                    <input
                      value={u.email}
                      onChange={(e) => {
                        const next = [...usersDraft];
                        next[idx] = { ...u, email: e.target.value };
                        setUsersDraft(next);
                      }}
                      className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs"
                    />
                    <select
                      value={u.role}
                      onChange={(e) => {
                        const next = [...usersDraft];
                        next[idx] = { ...u, role: e.target.value as "admin" | "editor" };
                        setUsersDraft(next);
                      }}
                      className="rounded-md border border-border bg-surface px-2 py-2 text-xs"
                    >
                      <option value="admin">Admin</option>
                      <option value="editor">Editor</option>
                    </select>
                    <label className="flex items-center gap-1.5 text-xs">
                      <input
                        type="checkbox"
                        checked={u.active}
                        onChange={(e) => {
                          const next = [...usersDraft];
                          next[idx] = { ...u, active: e.target.checked };
                          setUsersDraft(next);
                        }}
                      />
                      <span>Active</span>
                    </label>
                  </div>
                ))}
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => apiAction("save_users", { users: usersDraft }, "User roles saved.")}
                className="rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark"
              >
                Save Users
              </button>
            </div>
          )}

          {tab === "settings" && isAdmin && (
            <div className="space-y-4 rounded-xl border border-border bg-bg p-6">
              <h2 className="font-display text-2xl text-ink">Site Settings</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputRow
                  label="Site Name"
                  value={settingsDraft.siteName}
                  onChange={(v) => setSettingsDraft({ ...settingsDraft, siteName: v })}
                />
                <InputRow
                  label="Tagline"
                  value={settingsDraft.tagline}
                  onChange={(v) => setSettingsDraft({ ...settingsDraft, tagline: v })}
                />
                <InputRow
                  label="Default Base Currency"
                  value={settingsDraft.defaultBaseCurrency}
                  onChange={(v) => setSettingsDraft({ ...settingsDraft, defaultBaseCurrency: v.toUpperCase() })}
                />
                <InputRow
                  label="Default Quote Currency"
                  value={settingsDraft.defaultQuoteCurrency}
                  onChange={(v) => setSettingsDraft({ ...settingsDraft, defaultQuoteCurrency: v.toUpperCase() })}
                />
              </div>
              <InputRow
                label="Announcement Banner (optional)"
                value={settingsDraft.announcementBanner || ""}
                onChange={(v) => setSettingsDraft({ ...settingsDraft, announcementBanner: v })}
              />
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  apiAction("save_settings", settingsDraft as unknown as Record<string, unknown>, "Settings saved.")
                }
                className="rounded-md bg-dark px-4 py-2 text-xs font-medium text-on-dark"
              >
                Save Settings
              </button>
            </div>
          )}

          {tab === "audit" && isAdmin && (
            <div className="overflow-hidden rounded-xl border border-border bg-bg">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border bg-surface text-[11px] uppercase tracking-wider text-ink-secondary">
                    <th className="px-4 py-3 font-medium">Timestamp</th>
                    <th className="px-4 py-3 font-medium">Actor</th>
                    <th className="px-4 py-3 font-medium">Action</th>
                    <th className="px-4 py-3 font-medium">Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border font-mono">
                  {store.auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="px-4 py-2.5 text-ink-subtle">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="px-4 py-2.5 text-ink">
                        {log.actorEmail} ({log.actorRole})
                      </td>
                      <td className="px-4 py-2.5 text-ink">{log.action}</td>
                      <td className="px-4 py-2.5 font-sans text-ink-secondary">{log.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, dark = false }: { label: string; value: string; dark?: boolean }) {
  return (
    <div
      className={`rounded-xl border p-5 ${
        dark
          ? "dark-section border-dark-border bg-dark text-on-dark"
          : "border-border bg-surface text-ink"
      }`}
    >
      <p className={`text-[11px] uppercase tracking-[0.14em] ${dark ? "text-on-dark-muted" : "text-ink-subtle"}`}>
        {label}
      </p>
      <p className="mt-2 font-mono text-3xl font-semibold tabular">{value}</p>
    </div>
  );
}

function InputRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wider text-ink-secondary">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-ink focus:bg-bg"
      />
    </label>
  );
}

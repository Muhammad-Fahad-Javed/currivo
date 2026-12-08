import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, verifySameOrigin } from "@/lib/auth/session";
import { estimateReadingTime } from "@/lib/cms/markdown";
import { mutateCmsStore, readCmsStore } from "@/lib/cms/store";
import type {
  AdminUserRecord,
  Article,
  ArticleStatus,
  Category,
  FaqItem,
  HomepageContent,
  HomepagePairConfig,
  NavItem,
  RedirectRule,
  SiteSettings,
  StaticPageEntry,
  ToolOverride,
} from "@/lib/cms/types";

export const runtime = "nodejs";

const ADMIN_ONLY_ACTIONS = new Set([
  "save_navigation",
  "save_redirects",
  "save_settings",
  "save_users",
]);

function slugSafe(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const store = readCmsStore();
  return NextResponse.json({ ok: true, session, data: store });
}

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { action?: string; payload?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const action = body.action || "";
  const payload = body.payload || {};

  if (ADMIN_ONLY_ACTIONS.has(action) && session.role !== "admin") {
    return NextResponse.json(
      { ok: false, error: "Forbidden: administrator role required." },
      { status: 403 }
    );
  }

  try {
    switch (action) {
      case "save_article": {
        const input = payload as Partial<Article>;
        const title = String(input.title || "").trim();
        const slug = slugSafe(String(input.slug || title));
        const content = String(input.content || "").trim();
        const excerpt = String(input.excerpt || "").trim();
        const status: ArticleStatus =
          input.status === "published" || input.status === "scheduled" ? input.status : "draft";

        if (!title || !slug || !content) {
          return NextResponse.json(
            { ok: false, error: "Title, slug, and content are required." },
            { status: 422 }
          );
        }

        const nowIso = new Date().toISOString();
        const store = mutateCmsStore(
          (draft) => {
            const existingIdx = draft.articles.findIndex((a) => a.id === input.id);
            const duplicateSlug = draft.articles.find(
              (a) => a.slug === slug && a.id !== input.id
            );
            if (duplicateSlug) {
              throw new Error(`Slug "${slug}" is already used by another article.`);
            }

            const record: Article = {
              id: existingIdx >= 0 ? draft.articles[existingIdx].id : `art-${crypto.randomUUID().slice(0, 8)}`,
              slug,
              title,
              excerpt: excerpt || title,
              content,
              categorySlug: String(input.categorySlug || draft.categories[0]?.slug || "currency-exchange"),
              tags: Array.isArray(input.tags)
                ? input.tags.map((t) => String(t).trim()).filter(Boolean)
                : [],
              authorId: String(input.authorId || draft.authors[0]?.id || "editorial-desk"),
              featuredImage: input.featuredImage ? String(input.featuredImage).trim() : undefined,
              featuredImageAlt: input.featuredImageAlt ? String(input.featuredImageAlt).trim() : undefined,
              status,
              publishedAt:
                status === "published"
                  ? input.publishedAt || (existingIdx >= 0 ? draft.articles[existingIdx].publishedAt : nowIso)
                  : existingIdx >= 0
                  ? draft.articles[existingIdx].publishedAt
                  : nowIso,
              updatedAt: nowIso,
              scheduledFor:
                status === "scheduled" && input.scheduledFor
                  ? new Date(String(input.scheduledFor)).toISOString()
                  : undefined,
              seoTitle: input.seoTitle ? String(input.seoTitle).trim() : undefined,
              metaDescription: input.metaDescription ? String(input.metaDescription).trim() : undefined,
              canonicalUrl: input.canonicalUrl ? String(input.canonicalUrl).trim() : undefined,
              noindex: Boolean(input.noindex),
              ogImage: input.ogImage ? String(input.ogImage).trim() : undefined,
              focusKeyword: input.focusKeyword ? String(input.focusKeyword).trim() : undefined,
              readingTimeMinutes: estimateReadingTime(content),
              featured: Boolean(input.featured),
            };

            if (existingIdx >= 0) {
              draft.articles[existingIdx] = record;
            } else {
              draft.articles.unshift(record);
            }
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: `article.${status}`,
            target: `/blog/${slug}`,
            detail: `Saved article "${title}" (${status}).`,
          }
        );

        return NextResponse.json({ ok: true, data: store });
      }

      case "delete_article": {
        const id = String(payload.id || "");
        const store = mutateCmsStore(
          (draft) => {
            draft.articles = draft.articles.filter((a) => a.id !== id);
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "article.delete",
            target: id,
            detail: `Deleted article ${id}.`,
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "save_category": {
        const cat = payload as Partial<Category>;
        const name = String(cat.name || "").trim();
        const slug = slugSafe(String(cat.slug || name));
        const description = String(cat.description || "").trim();
        if (!name || !slug) {
          return NextResponse.json({ ok: false, error: "Name and slug required." }, { status: 422 });
        }
        const store = mutateCmsStore(
          (draft) => {
            const idx = draft.categories.findIndex((c) => c.slug === slug);
            if (idx >= 0) {
              draft.categories[idx] = { slug, name, description };
            } else {
              draft.categories.push({ slug, name, description });
            }
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "category.save",
            target: slug,
            detail: `Saved category "${name}".`,
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "delete_category": {
        const slug = String(payload.slug || "");
        const store = mutateCmsStore(
          (draft) => {
            draft.categories = draft.categories.filter((c) => c.slug !== slug);
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "category.delete",
            target: slug,
            detail: `Deleted category "${slug}".`,
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "save_faqs": {
        const faqs = Array.isArray(payload.faqs) ? (payload.faqs as FaqItem[]) : [];
        const store = mutateCmsStore(
          (draft) => {
            draft.faqs = faqs.map((f, idx) => ({
              id: f.id || `faq-${idx + 1}`,
              question: String(f.question || "").trim(),
              answer: String(f.answer || "").trim(),
              linkLabel: f.linkLabel ? String(f.linkLabel).trim() : undefined,
              linkHref: f.linkHref ? String(f.linkHref).trim() : undefined,
              order: Number(f.order) || idx + 1,
              published: Boolean(f.published),
            }));
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "faqs.update",
            target: "homepage-faqs",
            detail: `Updated ${faqs.length} FAQ items.`,
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "save_homepage": {
        const hp = payload as Partial<HomepageContent>;
        const store = mutateCmsStore(
          (draft) => {
            draft.homepage = { ...draft.homepage, ...hp };
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "homepage.update",
            target: "/",
            detail: "Updated homepage hero and trust copy.",
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "save_homepage_pairs": {
        const pairs = Array.isArray(payload.pairs) ? (payload.pairs as HomepagePairConfig[]) : [];
        const clean = pairs
          .map((p) => ({
            base: String(p.base || "").trim().toUpperCase(),
            quote: String(p.quote || "").trim().toUpperCase(),
          }))
          .filter((p) => p.base.length === 3 && p.quote.length === 3 && p.base !== p.quote);
        const store = mutateCmsStore(
          (draft) => {
            draft.homepagePairs = clean;
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "homepage.pairs.update",
            target: "/",
            detail: `Updated ${clean.length} homepage currency pairs.`,
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "save_tool_overrides": {
        const overrides = (payload.toolOverrides || {}) as Record<string, ToolOverride>;
        const store = mutateCmsStore(
          (draft) => {
            draft.toolOverrides = overrides;
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "tools.update",
            target: "/tools",
            detail: "Updated financial tool titles, descriptions, and card colors.",
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "save_static_page": {
        const pg = payload as Partial<StaticPageEntry>;
        const slug = slugSafe(String(pg.slug || ""));
        if (!slug || !pg.title || !pg.body) {
          return NextResponse.json(
            { ok: false, error: "Slug, title, and body are required." },
            { status: 422 }
          );
        }
        const store = mutateCmsStore(
          (draft) => {
            const idx = draft.staticPages.findIndex((p) => p.slug === slug);
            const entry: StaticPageEntry = {
              slug,
              title: String(pg.title).trim(),
              eyebrow: String(pg.eyebrow || "Information").trim(),
              summary: String(pg.summary || "").trim(),
              body: String(pg.body).trim(),
              seoTitle: pg.seoTitle ? String(pg.seoTitle).trim() : undefined,
              metaDescription: pg.metaDescription ? String(pg.metaDescription).trim() : undefined,
              updatedAt: new Date().toISOString(),
            };
            if (idx >= 0) draft.staticPages[idx] = entry;
            else draft.staticPages.push(entry);
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "page.update",
            target: `/${slug}`,
            detail: `Updated static page "${pg.title}".`,
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "save_navigation": {
        const items = Array.isArray(payload.navigation) ? (payload.navigation as NavItem[]) : [];
        const store = mutateCmsStore(
          (draft) => {
            draft.navigation = items.map((item, idx) => ({
              id: item.id || `nav-${idx + 1}`,
              label: String(item.label || "").trim(),
              href: String(item.href || "/").trim(),
              order: Number(item.order) || idx + 1,
              visible: Boolean(item.visible),
            }));
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "navigation.update",
            target: "header",
            detail: `Updated ${items.length} navigation links.`,
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "save_redirects": {
        const rules = Array.isArray(payload.redirects) ? (payload.redirects as RedirectRule[]) : [];
        for (const r of rules) {
          if (!String(r.from || "").startsWith("/") || !String(r.to || "").startsWith("/")) {
            return NextResponse.json(
              { ok: false, error: "Redirect paths must start with '/'." },
              { status: 422 }
            );
          }
        }
        const store = mutateCmsStore(
          (draft) => {
            draft.redirects = rules.map((r) => ({
              id: r.id || `red-${crypto.randomUUID().slice(0, 8)}`,
              from: String(r.from).trim(),
              to: String(r.to).trim(),
              permanent: Boolean(r.permanent),
              createdAt: r.createdAt || new Date().toISOString(),
            }));
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "redirects.update",
            target: "redirects",
            detail: `Saved ${rules.length} redirect rules.`,
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "save_settings": {
        const settings = payload as Partial<SiteSettings>;
        const store = mutateCmsStore(
          (draft) => {
            draft.settings = { ...draft.settings, ...settings };
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "settings.update",
            target: "site-settings",
            detail: "Updated global site settings.",
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      case "save_users": {
        const users = Array.isArray(payload.users) ? (payload.users as AdminUserRecord[]) : [];
        const store = mutateCmsStore(
          (draft) => {
            draft.users = users.map((u) => ({
              id: u.id || `usr-${crypto.randomUUID().slice(0, 8)}`,
              email: String(u.email || "").trim().toLowerCase(),
              name: String(u.name || "").trim(),
              role: u.role === "admin" ? "admin" : "editor",
              active: Boolean(u.active),
              createdAt: u.createdAt || new Date().toISOString(),
            }));
          },
          {
            actorEmail: session.email,
            actorRole: session.role,
            action: "users.update",
            target: "rbac",
            detail: `Updated ${users.length} user records.`,
          }
        );
        return NextResponse.json({ ok: true, data: store });
      }

      default:
        return NextResponse.json({ ok: false, error: `Unknown action: ${action}` }, { status: 400 });
    }
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to save changes." },
      { status: 400 }
    );
  }
}

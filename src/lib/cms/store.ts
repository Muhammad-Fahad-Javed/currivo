import "server-only";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { initialCmsSeed } from "./seed";
import type {
  AdminRole,
  Article,
  AuditLogEntry,
  CmsStoreData,
} from "./types";
import { estimateReadingTime } from "./markdown";

const PRIMARY_DATA_DIR = path.join(process.cwd(), "data");
const PRIMARY_STORE_PATH = path.join(PRIMARY_DATA_DIR, "cms.json");
const FALLBACK_STORE_PATH = "/tmp/currivo-cms.json";

function cloneSeed(): CmsStoreData {
  return JSON.parse(JSON.stringify(initialCmsSeed)) as CmsStoreData;
}

function resolveStorePath(): string {
  if (fs.existsSync(PRIMARY_STORE_PATH)) return PRIMARY_STORE_PATH;
  try {
    fs.mkdirSync(PRIMARY_DATA_DIR, { recursive: true });
    fs.accessSync(PRIMARY_DATA_DIR, fs.constants.W_OK);
    return PRIMARY_STORE_PATH;
  } catch {
    return FALLBACK_STORE_PATH;
  }
}

function writeStoreAtomic(filePath: string, data: CmsStoreData): void {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmpPath, filePath);
}

/**
 * Promotes any scheduled articles whose scheduledFor timestamp has passed.
 */
function promoteScheduled(store: CmsStoreData): boolean {
  const now = Date.now();
  let changed = false;
  for (const article of store.articles) {
    if (
      article.status === "scheduled" &&
      article.scheduledFor &&
      !Number.isNaN(Date.parse(article.scheduledFor)) &&
      Date.parse(article.scheduledFor) <= now
    ) {
      article.status = "published";
      article.publishedAt = article.scheduledFor;
      changed = true;
    }
  }
  return changed;
}

export function readCmsStore(): CmsStoreData {
  const storePath = resolveStorePath();
  if (!fs.existsSync(storePath)) {
    const seed = cloneSeed();
    try {
      writeStoreAtomic(storePath, seed);
    } catch {
      // Read-only fallback: return in-memory seed safely.
    }
    return seed;
  }

  try {
    const raw = fs.readFileSync(storePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<CmsStoreData>;
    const seed = cloneSeed();
    const merged: CmsStoreData = {
      ...seed,
      ...parsed,
      homepage: { ...seed.homepage, ...(parsed.homepage || {}) },
      homepagePairs: parsed.homepagePairs?.length ? parsed.homepagePairs : seed.homepagePairs,
      toolOverrides: { ...seed.toolOverrides, ...(parsed.toolOverrides || {}) },
      settings: { ...seed.settings, ...(parsed.settings || {}) },
    };
    if (promoteScheduled(merged)) {
      try {
        writeStoreAtomic(storePath, merged);
      } catch {
        // Ignore write error on read-only paths
      }
    }
    return merged;
  } catch {
    return cloneSeed();
  }
}

export function mutateCmsStore(
  mutator: (draft: CmsStoreData) => void,
  audit?: {
    actorEmail: string;
    actorRole: AdminRole;
    action: string;
    target: string;
    detail: string;
  }
): CmsStoreData {
  const store = readCmsStore();
  mutator(store);
  if (audit) {
    const entry: AuditLogEntry = {
      id: `log-${crypto.randomUUID().slice(0, 8)}`,
      timestamp: new Date().toISOString(),
      ...audit,
    };
    store.auditLogs = [entry, ...store.auditLogs].slice(0, 250);
  }
  const storePath = resolveStorePath();
  writeStoreAtomic(storePath, store);
  return store;
}

export function getPublishedArticles(): Article[] {
  const store = readCmsStore();
  return store.articles
    .filter((a) => a.status === "published")
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function getPublishedArticleBySlug(slug: string): Article | undefined {
  return getPublishedArticles().find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return getPublishedArticles().filter((a) => a.categorySlug === categorySlug);
}

export function getStaticPageBySlug(slug: string) {
  const store = readCmsStore();
  return store.staticPages.find((p) => p.slug === slug);
}

export function getVisibleNavItems() {
  const store = readCmsStore();
  return [...store.navigation]
    .filter((item) => item.visible)
    .sort((a, b) => a.order - b.order);
}

export function getPublishedFaqs() {
  const store = readCmsStore();
  return [...store.faqs]
    .filter((f) => f.published)
    .sort((a, b) => a.order - b.order);
}

export interface SeoDiagnostic {
  level: "warning" | "ok";
  message: string;
}

/**
 * Editorial SEO metadata diagnostics. Provides actionable checks on length,
 * indexability, and keyword presence without implying ranking guarantees.
 */
export function computeSeoDiagnostics(article: Partial<Article>): SeoDiagnostic[] {
  const out: SeoDiagnostic[] = [];
  const title = (article.seoTitle || article.title || "").trim();
  const desc = (article.metaDescription || article.excerpt || "").trim();
  const slug = (article.slug || "").trim();
  const body = (article.content || "").trim();
  const focus = (article.focusKeyword || "").trim().toLowerCase();

  if (!title) {
    out.push({ level: "warning", message: "Missing SEO title." });
  } else if (title.length < 30 || title.length > 65) {
    out.push({
      level: "warning",
      message: `SEO title is ${title.length} chars (recommended 30–65 for SERP display).`,
    });
  } else {
    out.push({ level: "ok", message: `SEO title length looks clean (${title.length} chars).` });
  }

  if (!desc) {
    out.push({ level: "warning", message: "Missing meta description." });
  } else if (desc.length < 90 || desc.length > 165) {
    out.push({
      level: "warning",
      message: `Meta description is ${desc.length} chars (recommended 90–165).`,
    });
  } else {
    out.push({ level: "ok", message: `Meta description length looks clean (${desc.length} chars).` });
  }

  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    out.push({ level: "warning", message: "Slug should use lowercase letters, numbers, and hyphens only." });
  }

  if (article.featuredImage && !article.featuredImageAlt?.trim()) {
    out.push({ level: "warning", message: "Featured image is missing descriptive alt text." });
  }

  if (article.noindex) {
    out.push({ level: "warning", message: "Marked noindex — excluded from sitemap and search indexing." });
  }

  if (focus) {
    const inTitle = title.toLowerCase().includes(focus);
    const inBody = body.toLowerCase().includes(focus);
    if (!inTitle && !inBody) {
      out.push({
        level: "warning",
        message: `Focus topic "${article.focusKeyword}" doesn't appear in title or body yet.`,
      });
    } else {
      out.push({
        level: "ok",
        message: `Focus topic "${article.focusKeyword}" is covered in editorial copy (editorial check only, not a ranking guarantee).`,
      });
    }
  }

  const mins = estimateReadingTime(body);
  if (mins < 2) {
    out.push({ level: "warning", message: "Article body is very short; consider expanding with practical examples." });
  }

  return out;
}

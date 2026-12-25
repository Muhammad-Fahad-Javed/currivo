import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { staticPairSlugs } from "@/lib/currency/pairs";
import { FINANCIAL_TOOLS } from "@/lib/tools/registry";
import { guides } from "@/data/guides";
import { getPublishedArticles, readCmsStore } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

function parseValidDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const ms = Date.parse(value);
  return Number.isNaN(ms) ? undefined : new Date(ms);
}

function normalizeInternalPath(rawPath: string, base: string): string | null {
  const trimmed = rawPath.trim();
  if (!trimmed) return null;

  let pathname = trimmed;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.origin !== base) return null;
      pathname = parsed.pathname;
    } catch {
      return null;
    }
  }

  if (!pathname.startsWith("/")) {
    pathname = `/${pathname}`;
  }
  if (pathname.length > 1 && pathname.endsWith("/")) {
    pathname = pathname.slice(0, -1);
  }
  return pathname;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const store = readCmsStore();

  const publishedArticles = getPublishedArticles().filter(
    (a) => !a.noindex && /^[a-z0-9-]+$/.test(a.slug)
  );
  const nonEmptyCategories = store.categories.filter((cat) =>
    publishedArticles.some((a) => a.categorySlug === cat.slug)
  );

  const latestArticleDate = publishedArticles.reduce<Date | undefined>((latest, a) => {
    const d = parseValidDate(a.updatedAt || a.publishedAt);
    if (!d) return latest;
    return !latest || d > latest ? d : latest;
  }, undefined);

  const coreRoutes: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    lastModified?: Date;
  }[] = [
    { path: "/", priority: 1.0, changeFrequency: "hourly" },
    { path: "/rates", priority: 0.8, changeFrequency: "hourly" },
    { path: "/tools", priority: 0.9, changeFrequency: "daily" },
    { path: "/blog", priority: 0.8, changeFrequency: "daily", lastModified: latestArticleDate },
    { path: "/guides", priority: 0.7, changeFrequency: "weekly" },
    { path: "/historical-rates", priority: 0.7, changeFrequency: "daily" },
    { path: "/about", priority: 0.5, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.5, changeFrequency: "monthly" },
    { path: "/data-sources", priority: 0.5, changeFrequency: "monthly" },
    { path: "/editorial-policy", priority: 0.5, changeFrequency: "monthly" },
    { path: "/corrections-policy", priority: 0.5, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.3, changeFrequency: "monthly" },
    { path: "/disclaimer", priority: 0.3, changeFrequency: "monthly" },
  ];

  const toolRoutes = FINANCIAL_TOOLS.filter(
    (t) => store.toolOverrides[t.slug]?.visible !== false
  ).map((t) => ({
    path: t.href,
    priority: t.slug === "currency-converter" ? 0.95 : 0.85,
    changeFrequency: "daily" as const,
  }));

  const pairRoutes = staticPairSlugs.map((slug) => ({
    path: `/convert/${slug}`,
    priority: 0.8,
    changeFrequency: "hourly" as const,
  }));

  const guideRoutes = guides.map((g) => ({
    path: `/guides/${g.slug}`,
    priority: 0.65,
    changeFrequency: "weekly" as const,
  }));

  const categoryRoutes = nonEmptyCategories.map((c) => ({
    path: `/blog/category/${c.slug}`,
    priority: 0.6,
    changeFrequency: "weekly" as const,
    lastModified: latestArticleDate,
  }));

  const articleRoutes = publishedArticles.map((a) => ({
    path: a.canonicalUrl || `/blog/${a.slug}`,
    priority: 0.7,
    changeFrequency: "weekly" as const,
    lastModified: parseValidDate(a.updatedAt || a.publishedAt),
  }));

  const all = [
    ...coreRoutes,
    ...toolRoutes,
    ...pairRoutes,
    ...guideRoutes,
    ...categoryRoutes,
    ...articleRoutes,
  ];

  const seen = new Set<string>();
  const out: MetadataRoute.Sitemap = [];

  for (const item of all) {
    const cleanPath = normalizeInternalPath(item.path, base);
    if (!cleanPath) continue;
    if (cleanPath.startsWith("/admin") || cleanPath.startsWith("/api")) continue;

    const url = `${base}${cleanPath === "/" ? "" : cleanPath}`;
    if (!seen.has(url)) {
      seen.add(url);
      const entry: MetadataRoute.Sitemap[number] = {
        url,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
      };
      if ("lastModified" in item && item.lastModified) {
        entry.lastModified = item.lastModified;
      }
      out.push(entry);
    }
  }

  return out;
}

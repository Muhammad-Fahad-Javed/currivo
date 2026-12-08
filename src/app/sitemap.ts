import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { staticPairSlugs } from "@/lib/currency/pairs";
import { FINANCIAL_TOOLS } from "@/lib/tools/registry";
import { guides } from "@/data/guides";
import { getPublishedArticles, readCmsStore } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const store = readCmsStore();
  const publishedArticles = getPublishedArticles().filter((a) => !a.noindex);
  const nonEmptyCategories = store.categories.filter((cat) =>
    publishedArticles.some((a) => a.categorySlug === cat.slug)
  );

  const coreRoutes = [
    { path: "", priority: 1.0, changeFrequency: "hourly" as const },
    { path: "/rates", priority: 0.8, changeFrequency: "hourly" as const },
    { path: "/tools", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/blog", priority: 0.8, changeFrequency: "daily" as const },
    { path: "/guides", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/historical-rates", priority: 0.7, changeFrequency: "daily" as const },
    { path: "/about", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/data-sources", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/editorial-policy", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/corrections-policy", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "monthly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "monthly" as const },
    { path: "/disclaimer", priority: 0.3, changeFrequency: "monthly" as const },
  ];

  const toolRoutes = FINANCIAL_TOOLS.map((t) => ({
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
  }));

  const articleRoutes = publishedArticles.map((a) => ({
    path: a.canonicalUrl || `/blog/${a.slug}`,
    priority: 0.7,
    changeFrequency: "weekly" as const,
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
    const cleanPath = item.path.startsWith("/") ? item.path : `/${item.path}`;
    const url = `${base}${cleanPath === "/" ? "" : cleanPath}`;
    if (!seen.has(url)) {
      seen.add(url);
      out.push({
        url,
        lastModified: now,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
      });
    }
  }

  return out;
}

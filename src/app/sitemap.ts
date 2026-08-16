import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { staticPairSlugs } from "@/lib/currency/pairs";
import { guides } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/converter",
    "/rates",
    "/historical-rates",
    "/currency-comparison",
    "/freelancer-calculator",
    "/salary-converter",
    "/travel-money-calculator",
    "/shopping-currency-calculator",
    "/guides",
    "/about",
    "/contact",
  ];

  const pairRoutes = staticPairSlugs.map((slug) => `/${slug}`);
  const guideRoutes = guides.map((g) => `/guides/${g.slug}`);

  return [...staticRoutes, ...pairRoutes, ...guideRoutes].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/converter" ? "hourly" : "weekly",
    priority: path === "" ? 1 : path === "/converter" ? 0.9 : pairRoutes.includes(path) ? 0.8 : 0.6,
  }));
}

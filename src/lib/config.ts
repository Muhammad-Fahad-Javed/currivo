/**
 * Central site configuration for Currivo Exchange.
 * NEXT_PUBLIC_SITE_URL must be set in production (see .env.example).
 */
function resolveSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (envUrl && !(process.env.VERCEL_ENV === "production" && envUrl.includes(".vercel.app"))) {
    return envUrl;
  }
  if (process.env.VERCEL_ENV === "production") {
    return "https://currivo.devs.surf";
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Currivo Exchange",
  shortName: "Currivo",
  tagline: "Know Your Money's Value.",
  description:
    "Convert currencies, explore exchange rates, and make smarter international money decisions with powerful financial tools.",
  url: resolveSiteUrl(),
  twitterHandle: "@currivo",
  locale: "en_US",
} as const;

export function absoluteUrl(path: string): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}`;
}

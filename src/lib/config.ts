/**
 * Central site configuration.
 * NEXT_PUBLIC_SITE_URL must be set in production (see .env.example).
 * Falls back to a placeholder-free localhost URL only for local development.
 */
export const siteConfig = {
  name: "Currivo",
  tagline: "Know Your Money's Value.",
  description:
    "Currivo is a currency conversion and money-tools platform. Convert currencies instantly, compare exchange rates, explore historical movement, and use free calculators built for freelancers, travelers, and shoppers.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  twitterHandle: "@currivo",
  locale: "en_US",
} as const;

export function absoluteUrl(path: string): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}`;
}

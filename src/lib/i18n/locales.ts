/**
 * International SEO architecture prepared for English (primary),
 * Portuguese (Brazil focus), and Urdu (Pakistan focus).
 * Additional language routes should only be enabled once full, human-reviewed
 * translations are ready — never ship machine-translated thin pages.
 */
export type SupportedLocale = "en" | "pt" | "ur";

export interface LocaleConfig {
  code: SupportedLocale;
  hreflang: string;
  label: string;
  nativeLabel: string;
  dir: "ltr" | "rtl";
  enabled: boolean;
  targetRegion: string;
}

export const LOCALES: Record<SupportedLocale, LocaleConfig> = {
  en: {
    code: "en",
    hreflang: "en",
    label: "English",
    nativeLabel: "English",
    dir: "ltr",
    enabled: true,
    targetRegion: "Global / United States",
  },
  pt: {
    code: "pt",
    hreflang: "pt-BR",
    label: "Portuguese",
    nativeLabel: "Português",
    dir: "ltr",
    enabled: false, // Enable when complete PT-BR localization is published
    targetRegion: "Brazil",
  },
  ur: {
    code: "ur",
    hreflang: "ur-PK",
    label: "Urdu",
    nativeLabel: "اردو",
    dir: "rtl",
    enabled: false, // Enable when complete UR-PK localization is published
    targetRegion: "Pakistan",
  },
};

export function getEnabledLocales(): LocaleConfig[] {
  return Object.values(LOCALES).filter((l) => l.enabled);
}

/**
 * Generates hreflang alternate links for enabled locales only, plus x-default.
 */
export function buildHreflangAlternates(canonicalPath: string, baseUrl: string): Record<string, string> {
  const clean = canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`;
  const base = baseUrl.replace(/\/$/, "");
  const languages: Record<string, string> = {
    "x-default": `${base}${clean === "/" ? "" : clean}`,
  };

  for (const loc of getEnabledLocales()) {
    if (loc.code === "en") {
      languages[loc.hreflang] = `${base}${clean === "/" ? "" : clean}`;
    } else {
      languages[loc.hreflang] = `${base}/${loc.code}${clean === "/" ? "" : clean}`;
    }
  }

  return languages;
}

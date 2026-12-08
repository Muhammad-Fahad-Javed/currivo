"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { currencyList } from "@/lib/currency/currencies";
import { pairSlug } from "@/lib/currency/pairs";
import { FINANCIAL_TOOLS } from "@/lib/tools/registry";
import { trackEvent } from "@/lib/analytics/track";

export interface SearchArticleItem {
  title: string;
  excerpt: string;
  href: string;
}

interface SearchItem {
  label: string;
  sublabel: string;
  href: string;
  group: "Currency" | "Tool" | "Guide" | "Article";
}

const staticGuides: SearchItem[] = [
  { label: "How Currency Conversion Works", sublabel: "Guide", href: "/guides/how-currency-conversion-works", group: "Guide" },
  { label: "Mid-Market Exchange Rate", sublabel: "Guide", href: "/guides/mid-market-exchange-rate", group: "Guide" },
  { label: "USD to PKR Guide", sublabel: "Guide", href: "/guides/usd-to-pkr-guide", group: "Guide" },
  { label: "GBP to PKR Guide", sublabel: "Guide", href: "/guides/gbp-to-pkr-guide", group: "Guide" },
  { label: "EUR to PKR Guide", sublabel: "Guide", href: "/guides/eur-to-pkr-guide", group: "Guide" },
  { label: "Currency Conversion Fees", sublabel: "Guide", href: "/guides/currency-conversion-fees", group: "Guide" },
  { label: "Exchange Rate Guide", sublabel: "Guide", href: "/guides/exchange-rate-guide", group: "Guide" },
];

const toolItems: SearchItem[] = [
  ...FINANCIAL_TOOLS.map((t) => ({
    label: t.title,
    sublabel: t.description,
    href: t.href,
    group: "Tool" as const,
  })),
  { label: "Historical Exchange Rates", sublabel: "7D to 1Y ECB reference charts", href: "/historical-rates", group: "Tool" },
  { label: "Exchange Rates Directory", sublabel: "Filterable live rates across 36 currencies", href: "/rates", group: "Tool" },
];

const currencyItems: SearchItem[] = currencyList.map((c) => ({
  label: `${c.code} — ${c.name}`,
  sublabel: c.country,
  href: `/convert/${pairSlug(c.code === "USD" ? "USD" : c.code, c.code === "USD" ? "PKR" : "USD")}`,
  group: "Currency",
}));

export function SiteSearch({ articles = [] }: { articles?: SearchArticleItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const allItems = useMemo<SearchItem[]>(() => {
    const blogItems: SearchItem[] = articles.map((a) => ({
      label: a.title,
      sublabel: a.excerpt,
      href: a.href,
      group: "Article",
    }));
    return [...toolItems, ...currencyItems, ...blogItems, ...staticGuides];
  }, [articles]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return toolItems.slice(0, 5);
    return allItems
      .filter((item) => `${item.label} ${item.sublabel} ${item.group}`.toLowerCase().includes(q))
      .slice(0, 10);
  }, [query, allItems]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 10);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function navigateTo(item: SearchItem) {
    trackEvent("search_performed", { group: item.group });
    setOpen(false);
    setQuery("");
    router.push(item.href);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search Currivo Exchange"
        className="flex h-9 items-center justify-center gap-2 rounded-md border border-border bg-bg px-2.5 text-ink-secondary transition-colors hover:border-ink hover:text-ink"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
        <span className="hidden text-xs font-medium sm:inline">Search</span>
        <kbd className="hidden rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-subtle lg:inline">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-dark/60 px-4 pt-20 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search Currivo Exchange"
            className="w-full max-w-xl overflow-hidden rounded-lg border border-border-strong bg-bg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-border px-4">
              <Search className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search currencies, calculators, articles, guides…"
                className="w-full bg-transparent py-3.5 text-sm text-ink outline-none placeholder:text-ink-subtle"
                aria-label="Search query"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="rounded p-1 text-ink-subtle hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="border-b border-border bg-surface px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-subtle">
              {query.trim() ? `Results for "${query.trim()}"` : "Quick Access Tools"}
            </div>
            <ul className="max-h-80 divide-y divide-border/70 overflow-y-auto">
              {query.trim() && results.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-ink-subtle">
                  No matches for &ldquo;{query}&rdquo;.
                </li>
              )}
              {results.map((item) => (
                <li key={item.href + item.label}>
                  <button
                    type="button"
                    onClick={() => navigateTo(item)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-surface"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-ink">{item.label}</span>
                      <span className="block truncate text-xs text-ink-secondary">{item.sublabel}</span>
                    </span>
                    <span className="shrink-0 rounded border border-border bg-surface px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ink-secondary">
                      {item.group}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

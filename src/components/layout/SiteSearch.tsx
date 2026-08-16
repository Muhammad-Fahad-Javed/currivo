"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { currencyList } from "@/lib/currency/currencies";
import { pairSlug } from "@/lib/currency/pairs";

interface SearchItem {
  label: string;
  sublabel: string;
  href: string;
  group: "Currency" | "Tool" | "Guide";
}

const tools: SearchItem[] = [
  { label: "Currency Converter", sublabel: "Convert between any two currencies", href: "/converter", group: "Tool" },
  { label: "Freelancer Calculator", sublabel: "Estimate take-home pay after fees", href: "/freelancer-calculator", group: "Tool" },
  { label: "Salary Converter", sublabel: "Compare salaries across currencies and periods", href: "/salary-converter", group: "Tool" },
  { label: "Travel Money Calculator", sublabel: "Budget a trip in another currency", href: "/travel-money-calculator", group: "Tool" },
  { label: "Shopping Currency Calculator", sublabel: "Price items in your home currency", href: "/shopping-currency-calculator", group: "Tool" },
  { label: "Currency Comparison", sublabel: "Compare two currencies side by side", href: "/currency-comparison", group: "Tool" },
  { label: "Historical Rates", sublabel: "See how a rate moved over time", href: "/historical-rates", group: "Tool" },
];

const guides: SearchItem[] = [
  { label: "How Currency Conversion Works", sublabel: "Guide", href: "/guides/how-currency-conversion-works", group: "Guide" },
  { label: "Mid-Market Exchange Rate", sublabel: "Guide", href: "/guides/mid-market-exchange-rate", group: "Guide" },
  { label: "USD to PKR Guide", sublabel: "Guide", href: "/guides/usd-to-pkr-guide", group: "Guide" },
  { label: "GBP to PKR Guide", sublabel: "Guide", href: "/guides/gbp-to-pkr-guide", group: "Guide" },
  { label: "EUR to PKR Guide", sublabel: "Guide", href: "/guides/eur-to-pkr-guide", group: "Guide" },
  { label: "Currency Conversion Fees", sublabel: "Guide", href: "/guides/currency-conversion-fees", group: "Guide" },
  { label: "Exchange Rate Guide", sublabel: "Guide", href: "/guides/exchange-rate-guide", group: "Guide" },
];

const currencyItems: SearchItem[] = currencyList.map((c) => ({
  label: `${c.code} — ${c.name}`,
  sublabel: c.country,
  href: `/${pairSlug(c.code, "PKR")}`,
  group: "Currency",
}));

const allItems = [...currencyItems, ...tools, ...guides];

export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allItems
      .filter((item) => `${item.label} ${item.sublabel}`.toLowerCase().includes(q))
      .slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search Currivo"
        className="flex h-9 w-9 items-center justify-center rounded-sm border border-line text-ink-muted transition-colors hover:text-ink sm:w-auto sm:px-3 sm:gap-2"
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
          <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M10 10l3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
        <span className="hidden text-xs sm:inline">Search</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 px-4 pt-24" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site search"
            className="w-full max-w-lg overflow-hidden rounded-sm border border-line bg-paper-raised shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-line px-4">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true" className="text-ink-faint shrink-0">
                <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.3" />
                <path d="M10 10l3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search currencies, tools, guides…"
                className="w-full bg-transparent py-3 text-sm text-ink outline-none placeholder:text-ink-faint"
                aria-label="Search"
              />
            </div>
            <ul className="max-h-80 overflow-y-auto py-1">
              {query.trim() && results.length === 0 && (
                <li className="px-4 py-6 text-center text-sm text-ink-faint">No matches for &ldquo;{query}&rdquo;.</li>
              )}
              {results.map((item) => (
                <li key={item.href + item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                      router.push(item.href);
                    }}
                    className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-emerald-tint"
                  >
                    <span>
                      <span className="block text-sm text-ink">{item.label}</span>
                      <span className="block text-xs text-ink-faint">{item.sublabel}</span>
                    </span>
                    <span className="shrink-0 rounded-sm border border-line px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-ink-faint">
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

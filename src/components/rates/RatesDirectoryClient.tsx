"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpDown, Search } from "lucide-react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { currencyList } from "@/lib/currency/currencies";
import { formatRate, formatRelativeTime } from "@/lib/currency/format";
import { pairSlug } from "@/lib/currency/pairs";
import { useRates } from "@/lib/currency/useRates";
import { RateDisclaimer } from "@/components/ui/Disclaimer";

interface RatesDirectoryClientProps {
  initialBase: string;
  initialRates: Record<string, number>;
  initialUpdatedAt: string;
  initialSource: string;
}

const REGIONS = ["All", "Americas", "Europe", "Asia-Pacific", "Middle East", "Africa"] as const;
type SortKey = "featured" | "code" | "rate-desc" | "rate-asc";

export function RatesDirectoryClient({
  initialBase,
  initialRates,
  initialUpdatedAt,
  initialSource,
}: RatesDirectoryClientProps) {
  const [base, setBase] = useState(initialBase);
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const [sort, setSort] = useState<SortKey>("featured");

  const fetched = useRates(base);
  const usingInitial = base === initialBase && !fetched.rates;
  const rates = usingInitial ? initialRates : fetched.rates;
  const updatedAt = usingInitial ? initialUpdatedAt : fetched.updatedAt;
  const loading = !usingInitial && fetched.loading;
  const error = !usingInitial ? fetched.error : null;

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = currencyList.filter((c) => {
      if (c.code === base) return false;
      if (region !== "All" && c.region !== region) return false;
      if (!q) return true;
      return [c.code, c.name, c.country, ...(c.keywords || [])]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    if (sort === "code") {
      return [...list].sort((a, b) => a.code.localeCompare(b.code));
    }
    if (sort === "rate-desc" && rates) {
      return [...list].sort((a, b) => (rates[b.code] ?? -1) - (rates[a.code] ?? -1));
    }
    if (sort === "rate-asc" && rates) {
      return [...list].sort((a, b) => (rates[a.code] ?? Infinity) - (rates[b.code] ?? Infinity));
    }
    return list;
  }, [base, query, region, sort, rates]);

  return (
    <div>
      <div className="mt-8 grid grid-cols-1 gap-4 rounded-md border border-border bg-surface-elevated p-5 md:grid-cols-[15rem_1fr_auto] md:items-end">
        <CurrencySelect id="rates-base" label="Base Currency" value={base} onChange={setBase} />

        <div>
          <label
            htmlFor="rates-search"
            className="block text-xs font-medium text-ink-secondary"
          >
            Filter Currencies
          </label>
          <div className="relative mt-1.5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
              aria-hidden="true"
            />
            <input
              id="rates-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search code, country, or currency…"
              className="w-full rounded-lg border border-border bg-bg py-2.5 pl-9 pr-3 text-sm text-ink outline-none transition-colors focus:border-ink"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="rates-sort"
            className="block text-xs font-medium text-ink-secondary"
          >
            Sort By
          </label>
          <div className="relative mt-1.5">
            <ArrowUpDown
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-subtle"
              aria-hidden="true"
            />
            <select
              id="rates-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="w-full rounded-lg border border-border bg-bg py-2.5 pl-9 pr-8 text-sm text-ink outline-none transition-colors focus:border-ink"
            >
              <option value="featured">Default Order</option>
              <option value="code">Code (A–Z)</option>
              <option value="rate-desc">Rate (High → Low)</option>
              <option value="rate-asc">Rate (Low → High)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Region filters */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {REGIONS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRegion(r)}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              region === r
                ? "border-ink bg-dark text-on-dark"
                : "border-border bg-bg text-ink-secondary hover:border-ink/50 hover:text-ink"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
        <p>
          Showing {rows.length} currencies quoted against 1 {base}
        </p>
        <p className="font-mono">
          {loading
            ? "Refreshing rates…"
            : updatedAt
            ? `Updated ${formatRelativeTime(updatedAt)} · source: ${initialSource}`
            : ""}
        </p>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-negative/30 bg-negative-tint px-4 py-3 text-sm text-negative"
        >
          {error}
        </p>
      )}

      <div className="mt-4 overflow-hidden rounded-md border border-border bg-surface-elevated">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-left text-xs font-medium text-ink-secondary">
                <th className="px-4 py-3.5">Currency</th>
                <th className="hidden px-4 py-3.5 sm:table-cell">Country / Region</th>
                <th className="px-4 py-3.5 text-right">1 {base} =</th>
                <th className="hidden px-4 py-3.5 text-right md:table-cell">Inverse (1 unit =)</th>
                <th className="px-4 py-3.5 text-right">Converter</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-ink-subtle">
                    No currencies match your filter.
                  </td>
                </tr>
              )}
              {rows.map((c) => {
                const rate = rates?.[c.code];
                const inv = rate && rate > 0 ? 1 / rate : null;
                return (
                  <tr key={c.code} className="transition-colors hover:bg-surface/70">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span aria-hidden="true" className="text-lg leading-none">
                          {c.flag}
                        </span>
                        <div>
                          <span className="font-mono font-semibold text-ink">{c.code}</span>{" "}
                          <span className="text-ink-secondary">{c.name}</span>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3.5 text-xs text-ink-secondary sm:table-cell">
                      {c.country}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-medium tabular text-ink">
                      {rate !== undefined ? formatRate(rate) : "—"}
                    </td>
                    <td className="hidden px-4 py-3.5 text-right font-mono text-xs tabular text-ink-secondary md:table-cell">
                      {inv !== null ? `${formatRate(inv)} ${base}` : "—"}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <Link
                        href={`/convert/${pairSlug(base, c.code)}`}
                        className="inline-flex items-center rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-dark hover:text-on-dark"
                      >
                        {base} → {c.code}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <RateDisclaimer className="mt-6" />
    </div>
  );
}

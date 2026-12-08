"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { currencyList, searchCurrencies } from "@/lib/currency/currencies";

interface CurrencySelectProps {
  value: string;
  onChange: (code: string) => void;
  label: string;
  id: string;
  compactDark?: boolean;
}

const SVG_FLAG_CODES: Record<string, string> = {
  USD: "us",
  GBP: "gb",
  PKR: "pk",
  BRL: "br",
  EUR: "eu",
  AED: "ae",
  SAR: "sa",
  JPY: "jp",
  AUD: "au",
  CAD: "ca",
  SGD: "sg",
  INR: "in",
};

export function CurrencySelect({
  value,
  onChange,
  label,
  id,
  compactDark = false,
}: CurrencySelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = useMemo(
    () => currencyList.find((c) => c.code === value),
    [value]
  );

  const results = useMemo(() => searchCurrencies(query), [query]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      setActiveIndex(0);
      inputRef.current?.focus();
    }, 10);
    return () => clearTimeout(timer);
  }, [open]);

  function pick(code: string) {
    onChange(code);
    setOpen(false);
    setQuery("");
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = results[activeIndex];
      if (item) pick(item.code);
    } else if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
    }
  }

  const svgFlag = selected ? SVG_FLAG_CODES[selected.code] : undefined;

  return (
    <div className="relative" ref={rootRef}>
      {!compactDark && (
        <label
          htmlFor={id}
          className="block text-xs font-medium text-ink-secondary"
        >
          {label}
        </label>
      )}
      {compactDark ? (
        <button
          id={id}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={label}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="flex items-center gap-2 rounded-lg py-1 pl-0.5 pr-1.5 text-left transition-colors hover:bg-white/5 focus:outline-none"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/10">
            {svgFlag ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={`/flags/${svgFlag}.svg`}
                alt=""
                width={24}
                height={24}
                className="h-full w-full object-cover"
              />
            ) : (
              <span aria-hidden="true" className="text-base leading-none">
                {selected?.flag}
              </span>
            )}
          </span>
          <span className="font-mono text-sm font-semibold tracking-wide text-white">
            {selected?.code}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 text-white/60 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      ) : (
        <button
          id={id}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="mt-1 flex w-full items-center justify-between gap-2 rounded border border-border bg-bg px-3 py-2 text-left transition-colors hover:border-border-strong focus-visible:border-ink"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span aria-hidden="true" className="text-lg leading-none">
              {selected?.flag}
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 font-mono text-sm font-semibold text-ink">
                <span>{selected?.code}</span>
                <span className="text-xs font-normal text-ink-subtle">{selected?.symbol}</span>
              </span>
              <span className="block truncate text-xs text-ink-secondary">{selected?.name}</span>
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      )}

      {open && (
        <div
          className={`absolute left-0 z-30 mt-1.5 w-72 max-w-[90vw] overflow-hidden rounded-lg border shadow-2xl ${
            compactDark
              ? "border-white/15 bg-[#1B1C20] text-white"
              : "border-border-strong bg-bg text-ink"
          }`}
        >
          <div
            className={`flex items-center gap-2 border-b px-3 py-2 ${
              compactDark ? "border-white/10" : "border-border"
            }`}
          >
            <Search
              className={`h-3.5 w-3.5 shrink-0 ${
                compactDark ? "text-white/45" : "text-ink-subtle"
              }`}
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={onKeyDown}
              placeholder="Search code, currency, or country…"
              aria-label="Search currency"
              className={`w-full bg-transparent py-1 text-sm outline-none ${
                compactDark
                  ? "text-white placeholder:text-white/40"
                  : "text-ink placeholder:text-ink-subtle"
              }`}
            />
          </div>
          <ul role="listbox" className="max-h-64 overflow-y-auto py-1">
            {results.length === 0 && (
              <li
                className={`px-3 py-5 text-center text-sm ${
                  compactDark ? "text-white/50" : "text-ink-subtle"
                }`}
              >
                No matching currency.
              </li>
            )}
            {results.map((c, i) => {
              const isSelected = c.code === value;
              const isActive = i === activeIndex;
              return (
                <li key={c.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => pick(c.code)}
                    className={`flex w-full items-center justify-between gap-2.5 px-3 py-2 text-left text-sm transition-colors ${
                      compactDark
                        ? `${isActive ? "bg-white/10" : ""} ${
                            isSelected ? "font-semibold text-white" : "text-white/75"
                          }`
                        : `${isActive ? "bg-surface" : ""} ${
                            isSelected ? "font-semibold text-ink" : "text-ink-secondary"
                          }`
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span aria-hidden="true" className="text-base leading-none">
                        {c.flag}
                      </span>
                      <span
                        className={`font-mono font-medium ${
                          compactDark ? "text-white" : "text-ink"
                        }`}
                      >
                        {c.code}
                      </span>
                      <span className="truncate">{c.name}</span>
                    </span>
                    <span
                      className={`shrink-0 font-mono text-xs ${
                        compactDark ? "text-white/45" : "text-ink-subtle"
                      }`}
                    >
                      {c.symbol}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

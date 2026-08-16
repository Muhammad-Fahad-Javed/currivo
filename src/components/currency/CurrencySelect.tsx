"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { currencyList, searchCurrencies } from "@/lib/currency/currencies";

interface CurrencySelectProps {
  value: string;
  onChange: (code: string) => void;
  label: string;
  id: string;
}

export function CurrencySelect({ value, onChange, label, id }: CurrencySelectProps) {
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
    }, 0);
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
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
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

  return (
    <div className="relative" ref={rootRef}>
      <label htmlFor={id} className="block text-xs font-medium uppercase tracking-wide text-ink-faint">
        {label}
      </label>
      <button
        id={id}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="mt-1.5 flex w-full items-center justify-between gap-2 rounded-sm border border-line bg-paper-raised px-3 py-2.5 text-left transition-colors hover:border-line-strong"
      >
        <span className="flex items-center gap-2 min-w-0">
          <span aria-hidden="true" className="text-lg leading-none">{selected?.flag}</span>
          <span className="min-w-0">
            <span className="block font-mono text-sm font-medium text-ink">{selected?.code}</span>
            <span className="block truncate text-xs text-ink-faint">{selected?.name}</span>
          </span>
        </span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="shrink-0 text-ink-faint">
          <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-30 mt-1.5 w-72 max-w-[90vw] overflow-hidden rounded-sm border border-line bg-paper-raised shadow-xl">
          <div className="border-b border-line p-2">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Search currency or country…"
              aria-label="Search currency"
              className="w-full rounded-sm bg-paper px-2.5 py-2 text-sm text-ink outline-none placeholder:text-ink-faint"
            />
          </div>
          <ul role="listbox" className="max-h-64 overflow-y-auto py-1">
            {results.length === 0 && (
              <li className="px-3 py-4 text-center text-sm text-ink-faint">No matching currency.</li>
            )}
            {results.map((c, i) => (
              <li key={c.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={c.code === value}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => pick(c.code)}
                  className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm ${
                    i === activeIndex ? "bg-emerald-tint" : ""
                  } ${c.code === value ? "font-medium" : ""}`}
                >
                  <span aria-hidden="true" className="text-base leading-none">{c.flag}</span>
                  <span className="font-mono text-ink">{c.code}</span>
                  <span className="truncate text-ink-muted">{c.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

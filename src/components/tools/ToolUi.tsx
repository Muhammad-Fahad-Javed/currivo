"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function ToolField({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary">
        <span>{label}</span>
        {hint && <span className="font-normal normal-case tracking-normal text-ink-subtle">{hint}</span>}
      </span>
      <span className="mt-1.5 block">{children}</span>
      {error && <span className="mt-1 block text-xs text-negative">{error}</span>}
    </label>
  );
}

export function DecimalInput({
  value,
  onChange,
  integerOnly = false,
  placeholder,
}: {
  value: string;
  onChange: (next: string) => void;
  integerOnly?: boolean;
  placeholder?: string;
}) {
  const regex = integerOnly ? /^\d*$/ : /^\d*\.?\d*$/;
  return (
    <input
      type="text"
      inputMode={integerOnly ? "numeric" : "decimal"}
      value={value}
      placeholder={placeholder}
      onChange={(e) => {
        if (regex.test(e.target.value)) onChange(e.target.value);
      }}
      className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 font-mono text-base tabular text-ink outline-none transition-colors focus:border-ink focus:bg-bg"
    />
  );
}

export function CopyValueButton({ text, label = "Copy result" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-md border border-dark-border bg-dark-card px-3 py-1.5 text-xs font-medium text-on-dark transition-colors hover:border-on-dark-muted"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-green-400" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function SummaryRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 py-1.5 font-mono text-sm tabular ${
        strong ? "font-semibold text-ink" : "text-ink-secondary"
      }`}
    >
      <span className="font-sans text-sm">{label}</span>
      <span>{value}</span>
    </div>
  );
}

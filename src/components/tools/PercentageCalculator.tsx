"use client";

import { useState } from "react";
import { CopyValueButton, DecimalInput, ToolField } from "@/components/tools/ToolUi";
import { calculatePercentage } from "@/lib/tools/calculations";

type Mode = "of" | "change" | "adjust";

export function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("change");
  const [aStr, setAStr] = useState("278.50");
  const [bStr, setBStr] = useState("272.00");

  const a = Number(aStr);
  const b = Number(bStr);
  const valid = aStr.trim() !== "" && bStr.trim() !== "" && Number.isFinite(a) && Number.isFinite(b);

  const res = valid ? calculatePercentage({ mode, a, b }) : { primary: 0, valid: false };

  const labels = {
    of: { first: "Percentage (%)", second: "Of value", unit: "" },
    change: { first: "Baseline / original value", second: "New / quoted value", unit: "%" },
    adjust: { first: "Starting amount", second: "Percentage adjustment (±%)", unit: "" },
  }[mode];

  const formatted = res.valid
    ? mode === "change"
      ? `${res.primary > 0 ? "+" : ""}${res.primary.toFixed(2)}%`
      : res.primary.toLocaleString("en-US", { maximumFractionDigits: 4 })
    : "—";

  return (
    <div className="rounded-xl border border-border bg-bg p-5 sm:p-7">
      <div className="flex flex-wrap gap-1.5 rounded-lg border border-border bg-surface p-1">
        {[
          { id: "change" as const, label: "% Change / FX Spread" },
          { id: "of" as const, label: "X% of Y" },
          { id: "adjust" as const, label: "Add / Subtract %" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
              mode === tab.id ? "bg-dark text-on-dark" : "text-ink-secondary hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ToolField label={labels.first}>
          <DecimalInput value={aStr} onChange={setAStr} />
        </ToolField>

        <ToolField label={labels.second}>
          {mode === "adjust" ? (
            <input
              type="text"
              inputMode="decimal"
              value={bStr}
              onChange={(e) => {
                if (/^-?\d*\.?\d*$/.test(e.target.value)) setBStr(e.target.value);
              }}
              className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 font-mono text-base tabular text-ink outline-none transition-colors focus:border-ink focus:bg-bg"
            />
          ) : (
            <DecimalInput value={bStr} onChange={setBStr} />
          )}
        </ToolField>
      </div>

      <div className="dark-section mt-6 rounded-xl border border-dark-border bg-dark p-5 text-on-dark">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-muted">
              Calculated Result
            </p>
            {res.error ? (
              <p className="mt-1.5 text-sm text-red-400">{res.error}</p>
            ) : (
              <p className="mt-1.5 font-mono text-3xl font-semibold tabular text-on-dark">
                {formatted}
              </p>
            )}
          </div>
          {res.valid && <CopyValueButton text={formatted} />}
        </div>
      </div>
    </div>
  );
}

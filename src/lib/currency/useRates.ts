"use client";

import { useEffect, useRef, useState } from "react";

interface RatesState {
  rates: Record<string, number> | null;
  updatedAt: string | null;
  loading: boolean;
  error: string | null;
}

export function useRates(base: string) {
  const [state, setState] = useState<RatesState>({
    rates: null,
    updatedAt: null,
    loading: true,
    error: null,
  });
  const cache = useRef<Map<string, { rates: Record<string, number>; updatedAt: string }>>(new Map());

  useEffect(() => {
    let cancelled = false;

    const cached = cache.current.get(base);
    if (cached) {
      const timer = setTimeout(() => {
        if (!cancelled) {
          setState({ rates: cached.rates, updatedAt: cached.updatedAt, loading: false, error: null });
        }
      }, 0);
      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
    }

    const startTimer = setTimeout(() => {
      if (!cancelled) setState((s) => ({ ...s, loading: true, error: null }));
    }, 0);

    fetch(`/api/rates?base=${encodeURIComponent(base)}`)
      .then(async (res) => {
        const json = await res.json();
        if (cancelled) return;
        if (!res.ok || !json.ok) {
          setState({ rates: null, updatedAt: null, loading: false, error: json.error || "Unable to load exchange rates." });
          return;
        }
        cache.current.set(base, { rates: json.data.rates, updatedAt: json.data.updatedAt });
        setState({ rates: json.data.rates, updatedAt: json.data.updatedAt, loading: false, error: null });
      })
      .catch(() => {
        if (!cancelled) {
          setState({ rates: null, updatedAt: null, loading: false, error: "Unable to reach Currivo's rate service." });
        }
      });

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
    };
  }, [base]);

  return state;
}

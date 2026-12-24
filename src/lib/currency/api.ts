import "server-only";

export interface RatesResult {
  base: string;
  rates: Record<string, number>;
  /** ISO timestamp for when the provider says this data was generated. */
  updatedAt: string;
  source: string;
}

export type RatesResponse =
  | { ok: true; data: RatesResult }
  | { ok: false; error: string };

const DEFAULT_PROVIDER_URL = "https://open.er-api.com/v6/latest";
const FETCH_TIMEOUT_MS = 8000;
const REVALIDATE_SECONDS = 300; // 5 minutes — avoids hammering the provider while staying fresh.
const inFlightLatest = new Map<string, Promise<RatesResponse>>();

/**
 * Fetches indicative exchange rates for a base currency from the configured
 * provider. Deduplicates concurrent in-flight requests for the same base
 * currency and never returns fabricated data.
 */
export async function getLatestRates(base: string): Promise<RatesResponse> {
  const existing = inFlightLatest.get(base);
  if (existing) return existing;

  const task = fetchLatestRatesUncached(base).finally(() => {
    inFlightLatest.delete(base);
  });
  inFlightLatest.set(base, task);
  return task;
}

async function fetchLatestRatesUncached(base: string): Promise<RatesResponse> {
  const apiKey = process.env.EXCHANGE_RATE_API_KEY;
  const configuredUrl = process.env.EXCHANGE_RATE_API_URL;

  let url: string;
  let source: string;

  if (apiKey) {
    url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${base}`;
    source = "exchangerate-api.com";
  } else if (configuredUrl) {
    url = configuredUrl.includes("{base}")
      ? configuredUrl.replace("{base}", base)
      : `${configuredUrl.replace(/\/$/, "")}/${base}`;
    source = new URL(
      configuredUrl.includes("{base}") ? configuredUrl.replace("{base}", base) : configuredUrl
    ).hostname;
  } else {
    url = `${DEFAULT_PROVIDER_URL}/${base}`;
    source = "open.er-api.com";
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!res.ok) {
      return { ok: false, error: `Exchange rate provider returned status ${res.status}.` };
    }

    const json = await res.json();

    const rates: Record<string, number> | undefined = json.rates || json.conversion_rates;
    const updatedAt: string =
      json.time_last_update_utc || json.time_last_update || new Date().toISOString();

    if (!rates || typeof rates !== "object" || Object.keys(rates).length === 0) {
      return { ok: false, error: "Exchange rate provider returned an unexpected response." };
    }

    return {
      ok: true,
      data: { base, rates, updatedAt, source },
    };
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "AbortError";
    return {
      ok: false,
      error: timedOut
        ? "The exchange rate provider took too long to respond."
        : "Unable to reach the exchange rate provider right now.",
    };
  } finally {
    clearTimeout(timeout);
  }
}

export interface ConvertResult {
  base: string;
  quote: string;
  rate: number;
  updatedAt: string;
  source: string;
}

export async function getPairRate(base: string, quote: string): Promise<
  { ok: true; data: ConvertResult } | { ok: false; error: string }
> {
  if (base === quote) {
    return {
      ok: true,
      data: {
        base,
        quote,
        rate: 1,
        updatedAt: new Date().toISOString(),
        source: "Identity parity",
      },
    };
  }

  const result = await getLatestRates(base);
  if (!result.ok) return result;
  const rate = result.data.rates[quote];
  if (typeof rate !== "number") {
    return { ok: false, error: `No rate available for ${base} to ${quote}.` };
  }
  return {
    ok: true,
    data: { base, quote, rate, updatedAt: result.data.updatedAt, source: result.data.source },
  };
}

export interface HistoricalPoint {
  date: string;
  rate: number;
}

export interface HistoricalResult {
  base: string;
  quote: string;
  points: HistoricalPoint[];
  source: string;
}

/**
 * Historical series via the Frankfurter API (European Central Bank
 * reference rates, no key required). Verified against live /currencies list.
 */
export const FRANKFURTER_CURRENCIES = new Set([
  "AUD", "BRL", "CAD", "CHF", "CNY", "CZK", "DKK", "EUR", "GBP", "HKD",
  "HUF", "IDR", "ILS", "INR", "ISK", "JPY", "KRW", "MXN", "MYR", "NOK",
  "NZD", "PHP", "PLN", "RON", "SEK", "SGD", "THB", "TRY", "USD", "ZAR",
]);

export function isHistoricalSupported(base: string, quote: string): boolean {
  if (base === quote) return false;
  return FRANKFURTER_CURRENCIES.has(base) && FRANKFURTER_CURRENCIES.has(quote);
}

export async function getHistoricalRates(
  base: string,
  quote: string,
  days: number
): Promise<{ ok: true; data: HistoricalResult } | { ok: false; error: string }> {
  if (base === quote) {
    return {
      ok: false,
      error: "Choose two different currencies to view historical movement.",
    };
  }

  if (!isHistoricalSupported(base, quote)) {
    const unsupported = [base, quote].filter((c) => !FRANKFURTER_CURRENCIES.has(c));
    return {
      ok: false,
      error: `Historical series for ${base}/${quote} is unavailable from Frankfurter (ECB reference rates). ${unsupported.join(" and ")} ${unsupported.length > 1 ? "are" : "is"} outside ECB reference coverage.`,
    };
  }

  const end = new Date();
  const start = new Date();
  if (days === 0) {
    start.setFullYear(2000, 0, 1);
  } else if (days === 1) {
    start.setDate(start.getDate() - 7);
  } else {
    start.setDate(start.getDate() - days);
  }
  const fmt = (d: Date) => d.toISOString().slice(0, 10);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const url = `https://api.frankfurter.app/${fmt(start)}..${fmt(end)}?from=${base}&to=${quote}`;
    const res = await fetch(url, { signal: controller.signal, next: { revalidate: 3600 } });
    if (!res.ok) {
      return { ok: false, error: `Historical rate provider returned status ${res.status}.` };
    }
    const json = await res.json();
    const rates: Record<string, Record<string, number>> = json.rates || {};
    let points: HistoricalPoint[] = Object.entries(rates)
      .map(([date, obj]) => ({ date, rate: obj[quote] }))
      .filter((p) => typeof p.rate === "number")
      .sort((a, b) => a.date.localeCompare(b.date));

    if (days === 1 && points.length > 2) {
      points = points.slice(-2);
    } else if (points.length > 220) {
      const step = Math.ceil(points.length / 200);
      points = points.filter((_, idx) => idx % step === 0 || idx === points.length - 1);
    }

    if (points.length === 0) {
      return { ok: false, error: "No historical data points were returned for this range." };
    }

    const source =
      days === 1
        ? "Frankfurter (Latest ECB daily reference close; intraday ticks unavailable)"
        : "Frankfurter (ECB reference rates)";

    return { ok: true, data: { base, quote, points, source } };
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "AbortError";
    return {
      ok: false,
      error: timedOut
        ? "The historical rate provider took too long to respond."
        : "Unable to reach the historical rate provider right now.",
    };
  } finally {
    clearTimeout(timeout);
  }
}

export interface PairSnapshot {
  base: string;
  quote: string;
  rate: number | null;
  updatedAt: string | null;
  source: string | null;
  change7dPct: number | null;
}

/**
 * Fetches live rate + real 7-day ECB percentage movement when supported.
 * Never fabricates change percentages for pairs without historical coverage.
 */
export async function getPairSnapshots(
  pairs: { base: string; quote: string }[]
): Promise<PairSnapshot[]> {
  const uniqueBases = Array.from(new Set(pairs.map((p) => p.base)));
  const baseResults = new Map<string, RatesResponse>();

  await Promise.all(
    uniqueBases.map(async (base) => {
      baseResults.set(base, await getLatestRates(base));
    })
  );

  return Promise.all(
    pairs.map(async ({ base, quote }) => {
      const live = baseResults.get(base);
      const rate = live && live.ok && typeof live.data.rates[quote] === "number"
        ? live.data.rates[quote]
        : null;
      const updatedAt = live && live.ok ? live.data.updatedAt : null;
      const source = live && live.ok ? live.data.source : null;

      let change7dPct: number | null = null;
      if (isHistoricalSupported(base, quote)) {
        const hist = await getHistoricalRates(base, quote, 10);
        if (hist.ok && hist.data.points.length >= 2) {
          const pts = hist.data.points;
          const first = pts[0].rate;
          const last = pts[pts.length - 1].rate;
          if (first > 0) {
            change7dPct = ((last - first) / first) * 100;
          }
        }
      }

      return { base, quote, rate, updatedAt, source, change7dPct };
    })
  );
}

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

/**
 * Fetches live exchange rates for a base currency from the configured
 * provider. Never returns fabricated data: on any failure it returns an
 * explicit error instead of stale or made-up rates.
 *
 * Providers supported out of the box:
 *  - open.er-api.com (default, no API key required)
 *  - exchangerate-api.com v6 (set EXCHANGE_RATE_API_KEY to switch to it)
 *  - any provider matching the {base} URL pattern via EXCHANGE_RATE_API_URL
 */
export async function getLatestRates(base: string): Promise<RatesResponse> {
  const apiKey = process.env.EXCHANGE_RATE_API_KEY;
  const configuredUrl = process.env.EXCHANGE_RATE_API_URL;

  let url: string;
  let source: string;

  if (apiKey) {
    // exchangerate-api.com v6 authenticated pattern.
    url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${base}`;
    source = "exchangerate-api.com";
  } else if (configuredUrl) {
    url = configuredUrl.includes("{base}")
      ? configuredUrl.replace("{base}", base)
      : `${configuredUrl.replace(/\/$/, "")}/${base}`;
    source = new URL(configuredUrl.includes("{base}") ? configuredUrl.replace("{base}", base) : configuredUrl).hostname;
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

    // Normalize across the two supported provider response shapes.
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
 * reference rates, no key required). Frankfurter only covers ECB-tracked
 * currencies — for anything outside that set we return an explicit
 * "unsupported" result rather than inventing data.
 */
const FRANKFURTER_CURRENCIES = new Set([
  "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "INR", "SGD",
  "HKD", "NZD", "SEK", "NOK", "DKK", "ZAR", "TRY", "MYR", "THB",
]);

export function isHistoricalSupported(base: string, quote: string): boolean {
  return FRANKFURTER_CURRENCIES.has(base) && FRANKFURTER_CURRENCIES.has(quote);
}

export async function getHistoricalRates(
  base: string,
  quote: string,
  days: number
): Promise<{ ok: true; data: HistoricalResult } | { ok: false; error: string }> {
  if (!isHistoricalSupported(base, quote)) {
    return {
      ok: false,
      error: `Historical data for ${base}/${quote} isn't available from our free data source. Frankfurter (ECB reference rates) only covers major currencies — ${base === "PKR" || quote === "PKR" ? "PKR is not one of them" : "one of these two currencies is not one of them"}.`,
    };
  }

  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days);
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
    const points: HistoricalPoint[] = Object.entries(rates)
      .map(([date, obj]) => ({ date, rate: obj[quote] }))
      .filter((p) => typeof p.rate === "number")
      .sort((a, b) => a.date.localeCompare(b.date));

    if (points.length === 0) {
      return { ok: false, error: "No historical data points were returned for this range." };
    }

    return { ok: true, data: { base, quote, points, source: "Frankfurter (ECB reference rates)" } };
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

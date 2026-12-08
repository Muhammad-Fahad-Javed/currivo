import { NextRequest, NextResponse } from "next/server";
import { getHistoricalRates } from "@/lib/currency/api";
import { isValidCurrencyCode } from "@/lib/currency/currencies";

export const runtime = "nodejs";

const ALLOWED_DAYS = new Set([0, 1, 7, 30, 90, 180, 365]);

export async function GET(req: NextRequest) {
  const base = (req.nextUrl.searchParams.get("base") || "USD").toUpperCase();
  const quote = (req.nextUrl.searchParams.get("quote") || "EUR").toUpperCase();
  const days = Number(req.nextUrl.searchParams.get("days") || 30);

  if (!isValidCurrencyCode(base) || !isValidCurrencyCode(quote)) {
    return NextResponse.json({ ok: false, error: "Unsupported currency code." }, { status: 400 });
  }
  if (!ALLOWED_DAYS.has(days)) {
    return NextResponse.json({ ok: false, error: "Unsupported day range." }, { status: 400 });
  }

  const result = await getHistoricalRates(base, quote, days);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 422 });
  }

  return NextResponse.json(
    { ok: true, data: result.data },
    { headers: { "Cache-Control": "public, max-age=1800, stale-while-revalidate=3600" } }
  );
}

import { NextRequest, NextResponse } from "next/server";
import { getLatestRates } from "@/lib/currency/api";
import { isValidCurrencyCode } from "@/lib/currency/currencies";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const base = (req.nextUrl.searchParams.get("base") || "USD").toUpperCase();

  if (!isValidCurrencyCode(base)) {
    return NextResponse.json(
      { ok: false, error: `"${base}" isn't a currency Currivo supports yet.` },
      { status: 400 }
    );
  }

  const result = await getLatestRates(base);

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 502 });
  }

  return NextResponse.json(
    { ok: true, data: result.data },
    { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=240" } }
  );
}

import { notFound, permanentRedirect } from "next/navigation";
import { parsePairSlug } from "@/lib/currency/pairs";

interface PageProps {
  params: Promise<{ pair: string }>;
}

/**
 * Preserves legacy root-level currency pair URLs (e.g. /usd-to-pkr) via
 * permanent 308 redirects to the canonical /convert/[pair] route.
 */
export default async function LegacyPairRedirect({ params }: PageProps) {
  const { pair } = await params;
  const resolved = parsePairSlug(pair);
  if (!resolved) notFound();
  permanentRedirect(`/convert/${resolved.slug}`);
}

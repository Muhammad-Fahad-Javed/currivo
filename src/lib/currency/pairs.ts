import { getCurrency, isValidCurrencyCode } from "./currencies";

export interface PairContent {
  base: string;
  quote: string;
  intro: string;
  howTo: string;
  factors: string[];
  faq: { question: string; answer: string }[];
  marketFocus?: "Pakistan" | "Brazil" | "Global";
}

/**
 * Curated editorial content for high-intent currency corridors across the
 * United States, Pakistan, Brazil, and major global pairs.
 * Uncurated ISO combinations remain routable with noindex protection against thin-page bloat.
 */
export const featuredPairs: PairContent[] = [
  {
    base: "USD",
    quote: "PKR",
    marketFocus: "Pakistan",
    intro:
      "The US Dollar to Pakistani Rupee rate is one of the highest-demand currency conversions in Pakistan—relied upon by remote freelancers billing international clients, families receiving remittances, importers, and students budgeting overseas tuition.",
    howTo:
      "Enter an amount in US Dollars, and Currivo Exchange multiplies it by the current indicative USD/PKR mid-market rate. Commercial banks, remittance apps, and currency exchange companies apply their own retail spread and fees on top of this benchmark.",
    factors: [
      "State Bank of Pakistan policy rates and foreign exchange reserve buffers",
      "Import payment demand and current-account trade flows",
      "Overseas Pakistani remittance inflows across the US, Gulf, and Europe",
      "US Federal Reserve interest rate decisions and broad US Dollar strength",
      "IMF program milestones and external sovereign financing conditions",
    ],
    faq: [
      {
        question: "Why does my bank or payout app offer a lower USD to PKR rate than Currivo Exchange?",
        answer:
          "Currivo Exchange displays the indicative mid-market rate—the midpoint between wholesale buy and sell prices. Banks and payout platforms add an exchange-rate margin and may deduct wire or payout fees, reducing the net PKR credited.",
      },
      {
        question: "Is the USD to PKR rate identical across Pakistani banks and open-market dealers?",
        answer:
          "No. Interbank quotes, commercial bank telegraphic transfer (TT) rates, and licensed exchange company counters each reflect different spreads, liquidity, and regulatory rules.",
      },
    ],
  },
  {
    base: "USD",
    quote: "BRL",
    marketFocus: "Brazil",
    intro:
      "The US Dollar to Brazilian Real corridor is a cornerstone pair across Latin America—essential for Brazilian remote engineers and designers paid in USD, international travelers, e-commerce importers, and businesses hedging dollar costs.",
    howTo:
      "Enter your US Dollar amount to calculate its indicative value in Brazilian Reais at the current mid-market rate. When converting into Brazil, remember to account for provider spreads as well as applicable local transaction taxes (such as IOF on card or FX settlements).",
    factors: [
      "Banco Central do Brasil (Copom) Selic interest rate decisions",
      "US Federal Reserve monetary policy and Treasury yield differentials",
      "Brazilian agricultural, energy, and commodity export surpluses",
      "Domestic fiscal outlook and inflation readings (IPCA)",
      "Global risk appetite toward emerging-market currencies",
    ],
    faq: [
      {
        question: "Why is my card or bank USD to BRL conversion higher than the mid-market rate?",
        answer:
          "Brazilian banks, credit cards, and remittance platforms charge an FX spread above the PTAX/mid-market benchmark, and cross-border card purchases or transfers can also carry Brazil's IOF tax.",
      },
      {
        question: "Does Currivo Exchange support historical USD to BRL charts?",
        answer:
          "Yes. BRL is covered by European Central Bank reference data via Frankfurter, so you can inspect 7-day, 1-month, 3-month, 6-month, and 1-year historical movement.",
      },
    ],
  },
  {
    base: "USD",
    quote: "EUR",
    marketFocus: "Global",
    intro:
      "USD to EUR is the world's most heavily traded currency pair, linking the United States and Eurozone economies for international trade, SaaS billing, remote contracts, and transatlantic travel.",
    howTo:
      "Enter a US Dollar amount to view its indicative Euro value at the current mid-market rate. Because USD/EUR has deep wholesale liquidity, competitive transfer services often price closer to mid-market than traditional high-street banks.",
    factors: [
      "Interest rate differentials between the US Federal Reserve and European Central Bank",
      "US and Eurozone inflation prints (CPI / HICP) and GDP growth",
      "Transatlantic energy prices and trade balances",
      "Global safe-haven demand for the US Dollar during market volatility",
    ],
    faq: [
      {
        question: "When is the best time to compare USD to EUR rates?",
        answer:
          "Wholesale liquidity is deepest during overlapping London and New York market hours, while retail banks sometimes widen spreads on weekends when interbank markets close.",
      },
    ],
  },
  {
    base: "USD",
    quote: "GBP",
    marketFocus: "Global",
    intro:
      "The US Dollar to British Pound Sterling pair connects two major global financial centers—used heavily by international businesses, UK-US remote workers, investors, and travelers.",
    howTo:
      "Enter an amount in USD to see the equivalent in British Pounds Sterling using the indicative mid-market benchmark before any card or wire fee.",
    factors: [
      "Bank of England and US Federal Reserve rate expectations",
      "UK inflation, wage growth, and gilt yield movements",
      "US macroeconomic data and dollar index (DXY) momentum",
      "Cross-border investment and trade flows between the US and UK",
    ],
    faq: [
      {
        question: "Why do USD to GBP quotes show more than two decimals in exchange tables?",
        answer:
          "While currency amounts are rounded to two decimals (£0.01), exchange rates between major currencies are quoted to four or more decimals because small percentage shifts matter on larger transfers.",
      },
    ],
  },
  {
    base: "GBP",
    quote: "PKR",
    marketFocus: "Pakistan",
    intro:
      "British Pound to Pakistani Rupee is one of the largest diaspora remittance corridors worldwide, serving British-Pakistani households, UK university students, property buyers, and cross-border freelancers.",
    howTo:
      "Enter an amount in Pounds Sterling to estimate the Pakistani Rupee payout at today's indicative mid-market rate, then compare transfer apps and banks on total PKR delivered.",
    factors: [
      "Bank of England monetary policy and UK inflation trends",
      "Pakistan's foreign exchange reserves and State Bank policy",
      "Seasonal UK-to-Pakistan remittance volume",
      "Global USD/GBP movements, since PKR cross rates settle via USD",
    ],
    faq: [
      {
        question: "Is sending GBP to Pakistan cheaper via a bank or a remittance app?",
        answer:
          "Specialized remittance services frequently offer tighter exchange margins than traditional UK high-street banks, though you should always compare the final PKR received after both spread and transfer fee.",
      },
    ],
  },
  {
    base: "EUR",
    quote: "PKR",
    marketFocus: "Pakistan",
    intro:
      "Euro to Pakistani Rupee is used extensively by overseas workers across Germany, Italy, Spain, France, and the wider Eurozone, as well as Pakistani importers sourcing European machinery and goods.",
    howTo:
      "Enter an amount in Euros to estimate the Pakistani Rupee value at the indicative mid-market rate.",
    factors: [
      "European Central Bank policy rates and Eurozone growth",
      "Pakistan's reserve position and import demand",
      "Indirect cross-rate moves through EUR/USD and USD/PKR",
    ],
    faq: [
      {
        question: "Why can EUR to PKR move more sharply than USD to PKR?",
        answer:
          "EUR/PKR reflects both Euro-Dollar fluctuations and Dollar-Rupee movements, compounding shifts when both legs move simultaneously.",
      },
    ],
  },
  {
    base: "EUR",
    quote: "BRL",
    marketFocus: "Brazil",
    intro:
      "Euro to Brazilian Real serves European-Brazilian trade, European travelers visiting Brazil, and Brazilian professionals working with EU-based employers and clients.",
    howTo:
      "Enter Euros to calculate the Brazilian Real equivalent using our indicative mid-market rate, and inspect historical ECB trends directly on the chart.",
    factors: [
      "European Central Bank versus Banco Central do Brasil interest rate differentials",
      "EU-Mercosur trade flows and European industrial demand for Brazilian commodities",
      "Eurozone inflation and Brazil's domestic fiscal outlook",
    ],
    faq: [
      {
        question: "Can I view historical EUR to BRL movement on Currivo Exchange?",
        answer:
          "Yes—both EUR and BRL are published in European Central Bank reference series, enabling 7D to 1Y historical views.",
      },
    ],
  },
  {
    base: "USD",
    quote: "INR",
    marketFocus: "Global",
    intro:
      "US Dollar to Indian Rupee is one of the highest-volume currency corridors in Asia—used by global technology teams, IT exporters, NRIs sending remittances, and international students.",
    howTo:
      "Enter a USD amount to see the estimated Indian Rupee equivalent at the indicative mid-market rate, with historical ECB series available for trend inspection.",
    factors: [
      "Reserve Bank of India liquidity management and policy rates",
      "US Federal Reserve interest rate path and capital inflows",
      "Crude oil prices, given India's energy import bill",
      "IT services exports and NRI remittance volumes",
    ],
    faq: [
      {
        question: "Does USD to INR include historical data?",
        answer:
          "Yes, USD/INR historical reference rates are supported across 7-day, 1-month, 3-month, 6-month, and 1-year periods.",
      },
    ],
  },
  {
    base: "AED",
    quote: "PKR",
    marketFocus: "Pakistan",
    intro:
      "UAE Dirham to Pakistani Rupee is one of Pakistan's top remittance corridors, connecting millions of Pakistani professionals in Dubai, Abu Dhabi, and Sharjah with families back home.",
    howTo:
      "Enter an amount in UAE Dirhams to estimate the Pakistani Rupee payout at today's indicative mid-market rate.",
    factors: [
      "The UAE Dirham's long-standing fixed peg to the US Dollar",
      "Remittance volume from the UAE workforce",
      "State Bank of Pakistan FX liquidity and interbank USD/PKR dynamics",
    ],
    faq: [
      {
        question: "Why does AED to PKR track USD to PKR so closely?",
        answer:
          "Because the UAE Dirham is pegged to the US Dollar at 3.6725 AED per USD, AED/PKR moves almost in lockstep with USD/PKR.",
      },
    ],
  },
  {
    base: "SAR",
    quote: "PKR",
    marketFocus: "Pakistan",
    intro:
      "Saudi Riyal to Pakistani Rupee serves the large Pakistani expatriate community in Saudi Arabia as well as pilgrims budgeting for Hajj and Umrah travel.",
    howTo:
      "Enter an amount in Saudi Riyals to see the estimated Pakistani Rupee value before exchange house spreads.",
    factors: [
      "The Saudi Riyal's fixed peg to the US Dollar",
      "Worker remittances from Saudi Arabia",
      "Seasonal physical cash demand around Hajj and Umrah",
    ],
    faq: [
      {
        question: "Why do exchange counters quote slightly different SAR/PKR cash rates during Hajj season?",
        answer:
          "Even though SAR is pegged to USD, local demand for physical Riyal banknotes can widen retail exchange-company spreads ahead of peak pilgrimage travel.",
      },
    ],
  },
  {
    base: "CAD",
    quote: "PKR",
    marketFocus: "Pakistan",
    intro:
      "Canadian Dollar to Pakistani Rupee is widely checked by Pakistani-Canadians, international students in Canada, and households comparing remittance and tuition costs.",
    howTo:
      "Enter Canadian Dollars to calculate the Pakistani Rupee estimate at the indicative mid-market rate.",
    factors: [
      "Bank of Canada policy rates",
      "Global crude oil and commodity prices affecting CAD",
      "Pakistan's foreign reserves and import balance",
    ],
    faq: [
      {
        question: "What makes CAD/PKR move differently from USD/PKR?",
        answer:
          "The Canadian Dollar is commodity-sensitive and shifts with Bank of Canada policy relative to the Fed, adding movement independent of PKR.",
      },
    ],
  },
  {
    base: "AUD",
    quote: "PKR",
    marketFocus: "Pakistan",
    intro:
      "Australian Dollar to Pakistani Rupee supports students, skilled migrants, and diaspora families transferring funds between Australia and Pakistan.",
    howTo:
      "Enter Australian Dollars to estimate the Pakistani Rupee equivalent before bank wire or remittance fees.",
    factors: [
      "Reserve Bank of Australia interest rate decisions",
      "Global industrial commodity prices and Asia-Pacific growth",
      "Pakistan's domestic currency demand",
    ],
    faq: [
      {
        question: "Why can AUD/PKR fluctuate noticeably week to week?",
        answer:
          "AUD often responds quickly to commodity markets and global risk sentiment, layering onto domestic PKR movements.",
      },
    ],
  },
  {
    base: "INR",
    quote: "PKR",
    marketFocus: "Pakistan",
    intro:
      "Indian Rupee to Pakistani Rupee is used primarily for economic comparison, purchasing-power research, and regional trade reference.",
    howTo:
      "Enter Indian Rupees to see the cross-rate equivalent in Pakistani Rupees calculated from each currency's global USD rate.",
    factors: [
      "Reserve Bank of India monetary policy",
      "State Bank of Pakistan monetary policy",
      "Respective USD/INR and USD/PKR exchange trends",
    ],
    faq: [
      {
        question: "Can I convert INR directly to PKR at a bank?",
        answer:
          "Direct retail exchange between INR and PKR is generally unavailable due to limited direct financial corridors; this rate is for reference and comparison.",
      },
    ],
  },
  {
    base: "CNY",
    quote: "PKR",
    marketFocus: "Pakistan",
    intro:
      "Chinese Yuan to Pakistani Rupee is increasingly important for bilateral commerce, manufacturing imports, and infrastructure supply chains between China and Pakistan.",
    howTo:
      "Enter Chinese Yuan (RMB) to estimate Pakistani Rupee import or invoice costs at the indicative mid-market rate.",
    factors: [
      "People's Bank of China daily reference fixing",
      "China-Pakistan bilateral trade settlements",
      "Pakistan's foreign exchange liquidity",
    ],
    faq: [
      {
        question: "Is CNY freely floating against PKR?",
        answer:
          "The People's Bank of China manages CNY within a controlled band around a daily fixing, which shapes how CNY/PKR moves compared with freely floating pairs.",
      },
    ],
  },
  {
    base: "JPY",
    quote: "PKR",
    marketFocus: "Pakistan",
    intro:
      "Japanese Yen to Pakistani Rupee is widely referenced by automotive importers, electronics buyers, and students studying in Japan.",
    howTo:
      "Enter Japanese Yen to estimate its Pakistani Rupee equivalent—note that JPY has zero minor decimal units in everyday pricing.",
    factors: [
      "Bank of Japan yield and interest rate policy",
      "Global safe-haven demand for the Yen",
      "Pakistan's vehicle and industrial import demand",
    ],
    faq: [
      {
        question: "Why is JPY displayed without decimals?",
        answer:
          "Everyday Japanese Yen transactions do not use fractional subunits, so Currivo Exchange formats JPY as whole numbers.",
      },
    ],
  },
];

export interface ResolvedPair {
  base: string;
  quote: string;
  slug: string;
  content?: PairContent;
}

export function pairSlug(base: string, quote: string): string {
  return `${base.toLowerCase()}-to-${quote.toLowerCase()}`;
}

/** Parses a slug like "usd-to-pkr" into currency codes, validating both. */
export function parsePairSlug(slug: string): ResolvedPair | null {
  const match = /^([a-z]{3})-to-([a-z]{3})$/i.exec(slug);
  if (!match) return null;
  const base = match[1].toUpperCase();
  const quote = match[2].toUpperCase();
  if (!isValidCurrencyCode(base) || !isValidCurrencyCode(quote) || base === quote) return null;
  const content = featuredPairs.find((p) => p.base === base && p.quote === quote);
  return { base, quote, slug: pairSlug(base, quote), content };
}

export function pairTitle(base: string, quote: string): string {
  const b = getCurrency(base);
  const q = getCurrency(quote);
  return `${base} to ${quote}${b && q ? ` — ${b.name} to ${q.name}` : ""}`;
}

/** Related pairs sharing the quote or base currency, excluding the current pair. */
export function relatedPairs(base: string, quote: string, limit = 6): { base: string; quote: string }[] {
  const sameQuote = featuredPairs.filter((p) => p.quote === quote && p.base !== base);
  const sameBase = featuredPairs.filter((p) => p.base === base && p.quote !== quote);
  const combined = [...sameQuote, ...sameBase];
  const seen = new Set<string>();
  const out: { base: string; quote: string }[] = [];
  for (const p of combined) {
    const key = `${p.base}-${p.quote}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push({ base: p.base, quote: p.quote });
    }
    if (out.length >= limit) break;
  }
  return out;
}

export const staticPairSlugs: string[] = featuredPairs.map((p) => pairSlug(p.base, p.quote));

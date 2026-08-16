import { getCurrency, isValidCurrencyCode } from "./currencies";

export interface PairContent {
  base: string;
  quote: string;
  intro: string;
  howTo: string;
  factors: string[];
  faq: { question: string; answer: string }[];
}

/**
 * Editorial content for the pairs we actively promote and link to from the
 * homepage and navigation. Any other valid ISO pair (e.g. /eur-to-jpy) is
 * still routable and rendered with generic-but-accurate copy — this keeps
 * the architecture ready for hundreds of pairs without shipping thin,
 * templated pages for the ones we haven't written real content for yet.
 */
export const featuredPairs: PairContent[] = [
  {
    base: "USD",
    quote: "PKR",
    intro:
      "The US Dollar to Pakistani Rupee rate is one of the most searched conversions in Pakistan, used by freelancers billing overseas clients, families receiving remittances, importers, and students planning to study abroad.",
    howTo:
      "Enter an amount in US Dollars, and Currivo multiplies it by the current USD/PKR mid-market rate to estimate what you'd receive in Pakistani Rupees. Banks, money transfer services, and card networks apply their own margin on top of this rate, so the amount you actually receive will usually be a little lower.",
    factors: [
      "Pakistan's foreign exchange reserves and State Bank of Pakistan policy",
      "Import and export demand for US Dollars",
      "Remittance flows from overseas Pakistani workers",
      "Interest rate decisions from the US Federal Reserve",
      "Broader emerging-market currency sentiment",
    ],
    faq: [
      {
        question: "Why does my bank give a different USD to PKR rate than Currivo?",
        answer:
          "Currivo shows an indicative mid-market rate — the midpoint between buy and sell prices in the wholesale currency market. Banks, exchange companies, and payment apps add a margin on top to cover their costs and profit, so their quoted rate is usually slightly less favorable.",
      },
      {
        question: "Is the USD to PKR rate the same everywhere in Pakistan?",
        answer:
          "No. Open market exchange companies, banks, and online platforms can each quote a different rate depending on their own margins and local supply and demand for dollars.",
      },
    ],
  },
  {
    base: "GBP",
    quote: "PKR",
    intro:
      "The British Pound to Pakistani Rupee rate matters for the large Pakistani diaspora in the United Kingdom sending money home, as well as UK-based students, freelancers, and businesses trading with Pakistan.",
    howTo:
      "Enter an amount in Pounds Sterling to see an estimated Pakistani Rupee equivalent based on the current GBP/PKR mid-market rate. Remittance services and banks typically apply their own exchange margin and, in some cases, a flat transfer fee.",
    factors: [
      "Bank of England interest rate decisions",
      "UK economic data and inflation trends",
      "Pakistan's currency reserves and import demand",
      "Remittance corridor volume between the UK and Pakistan",
    ],
    faq: [
      {
        question: "Is sending GBP to Pakistan cheaper through a bank or a money transfer app?",
        answer:
          "It depends on the provider. Dedicated remittance services often offer rates closer to the mid-market rate with lower fees than traditional banks, but it's worth comparing the total amount received, not just the advertised rate.",
      },
    ],
  },
  {
    base: "EUR",
    quote: "PKR",
    intro:
      "The Euro to Pakistani Rupee conversion is widely used by the Pakistani community across the Eurozone, as well as importers and exporters trading with European partners.",
    howTo:
      "Enter a Euro amount to estimate its Pakistani Rupee value using the current EUR/PKR mid-market rate. The final amount from your bank or transfer provider may differ once their margin and any fees are applied.",
    factors: [
      "European Central Bank monetary policy",
      "Eurozone trade balance and inflation data",
      "Pakistan's dollar-denominated debt obligations, which indirectly affect all major currency pairs",
      "Global risk sentiment toward emerging-market currencies",
    ],
    faq: [
      {
        question: "Does the EUR to PKR rate move as much as USD to PKR?",
        answer:
          "EUR/PKR tends to reflect both EUR/USD movements and USD/PKR movements, since Euro-to-Rupee trades are usually priced through the Dollar. It can be more volatile than either pair on its own.",
      },
    ],
  },
  {
    base: "AED",
    quote: "PKR",
    intro:
      "Millions of Pakistanis work in the United Arab Emirates, making UAE Dirham to Pakistani Rupee one of the most important remittance corridors for Pakistan's economy.",
    howTo:
      "Enter a Dirham amount to see its estimated Rupee value at the current AED/PKR mid-market rate. Exchange houses in the UAE and banks in Pakistan each apply their own margin, so compare the final payout amount, not just the rate.",
    factors: [
      "The UAE Dirham's peg to the US Dollar, which links AED/PKR closely to USD/PKR",
      "Remittance volume from Pakistani workers in the UAE",
      "Pakistan's central bank interventions in the currency market",
    ],
    faq: [
      {
        question: "Why is AED to PKR so closely linked to USD to PKR?",
        answer:
          "The UAE Dirham has been pegged to the US Dollar at a fixed rate for decades, so AED/PKR moves almost in lockstep with USD/PKR — the Dirham itself doesn't fluctuate against the Dollar.",
      },
    ],
  },
  {
    base: "SAR",
    quote: "PKR",
    intro:
      "Saudi Riyal to Pakistani Rupee is a key conversion for the large Pakistani workforce in Saudi Arabia, from remittances to pilgrims budgeting for Hajj and Umrah trips.",
    howTo:
      "Enter a Riyal amount to estimate its Rupee equivalent at the current SAR/PKR mid-market rate. Money transfer operators and exchange companies will typically quote a slightly different rate once their margin is applied.",
    factors: [
      "The Saudi Riyal's peg to the US Dollar",
      "Remittance flows tied to the size of Pakistan's workforce in Saudi Arabia",
      "Seasonal demand spikes around Hajj and Umrah",
    ],
    faq: [
      {
        question: "Does the SAR to PKR rate change seasonally?",
        answer:
          "The underlying SAR/USD rate is fixed by Saudi Arabia's currency peg, but PKR demand can rise seasonally around Hajj and Umrah travel, which can affect the rates offered by exchange companies even if the mid-market rate itself is stable.",
      },
    ],
  },
  {
    base: "CAD",
    quote: "PKR",
    intro:
      "Canadian Dollar to Pakistani Rupee is used by the growing Pakistani-Canadian community, students, and skilled workers sending money home or comparing costs before a move.",
    howTo:
      "Enter a Canadian Dollar amount to see an estimated Rupee value using the current CAD/PKR mid-market rate, then compare against what your bank or transfer provider actually offers.",
    factors: [
      "Bank of Canada interest rate policy",
      "Global oil prices, which influence the Canadian Dollar",
      "Pakistan's currency reserves and import demand",
    ],
    faq: [
      {
        question: "What affects the Canadian Dollar's value against the Rupee?",
        answer:
          "CAD/PKR is influenced by Bank of Canada policy and commodity prices (since the Canadian Dollar is sensitive to oil), combined with Pakistan-specific factors like reserves and import demand.",
      },
    ],
  },
  {
    base: "AUD",
    quote: "PKR",
    intro:
      "Australian Dollar to Pakistani Rupee is commonly searched by the Pakistani community in Australia, along with students and skilled migrants planning a move.",
    howTo:
      "Enter an Australian Dollar amount to estimate the Rupee equivalent using the current AUD/PKR mid-market rate. Actual amounts received through banks or transfer apps will typically be slightly lower after fees and margin.",
    factors: [
      "Reserve Bank of Australia interest rate decisions",
      "Commodity export prices, which strongly influence AUD",
      "Pakistan-specific currency factors, including reserves and import demand",
    ],
    faq: [
      {
        question: "Why does AUD to PKR fluctuate more than some other pairs?",
        answer:
          "The Australian Dollar is a commodity-linked currency, so it tends to move with global commodity prices and risk sentiment, adding an extra layer of movement on top of Pakistan-specific factors.",
      },
    ],
  },
  {
    base: "INR",
    quote: "PKR",
    intro:
      "Indian Rupee to Pakistani Rupee is mostly used for reference, research, and cross-border business rather than everyday transfers, since direct currency conversion between the two countries is limited.",
    howTo:
      "Enter an Indian Rupee amount to see an estimated Pakistani Rupee value. This conversion is typically calculated through both currencies' rates against the US Dollar rather than a direct market.",
    factors: [
      "Reserve Bank of India monetary policy",
      "State Bank of Pakistan monetary policy",
      "Both currencies' relationship to the US Dollar",
    ],
    faq: [
      {
        question: "Can I actually exchange INR for PKR directly?",
        answer:
          "Direct retail conversion between Indian Rupees and Pakistani Rupees is uncommon due to limited formal currency exchange between the two countries. This page is intended for reference and comparison rather than as a transfer tool.",
      },
    ],
  },
  {
    base: "CNY",
    quote: "PKR",
    intro:
      "Chinese Yuan to Pakistani Rupee is increasingly relevant given growing trade and investment ties between China and Pakistan, including businesses importing goods from China.",
    howTo:
      "Enter a Yuan amount to estimate its Rupee equivalent using the current CNY/PKR mid-market rate — useful for budgeting import costs before contacting a supplier or bank for an exact quote.",
    factors: [
      "The People's Bank of China's managed exchange rate policy",
      "China-Pakistan trade volume under bilateral trade agreements",
      "Pakistan's foreign currency reserves",
    ],
    faq: [
      {
        question: "Is the Yuan's exchange rate freely floating?",
        answer:
          "No. China manages the Yuan's value within a controlled band against a basket of currencies, which makes CNY/PKR behave somewhat differently from freely floating pairs like GBP/PKR.",
      },
    ],
  },
  {
    base: "JPY",
    quote: "PKR",
    intro:
      "Japanese Yen to Pakistani Rupee is used for trade, education, and travel planning between Japan and Pakistan, along with reference for import pricing on Japanese goods.",
    howTo:
      "Enter a Yen amount to see its estimated Rupee value. Because the Yen is typically quoted in larger units, results are shown per 1, 100, and larger amounts of Yen for easier reading.",
    factors: [
      "Bank of Japan monetary policy, including its historically low interest rates",
      "Global risk sentiment, since the Yen is often used as a safe-haven currency",
      "Pakistan's currency reserves and import demand",
    ],
    faq: [
      {
        question: "Why is the Yen shown with 0 decimal places?",
        answer:
          "The Japanese Yen doesn't use subunits in everyday pricing, so Currivo displays Yen amounts as whole numbers to match how they're normally quoted.",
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

/** Related pairs to link to from a given pair page (same quote currency, different base). */
export function relatedPairs(base: string, quote: string, limit = 6): { base: string; quote: string }[] {
  return featuredPairs
    .filter((p) => p.quote === quote && p.base !== base)
    .slice(0, limit)
    .map((p) => ({ base: p.base, quote: p.quote }));
}

export const staticPairSlugs: string[] = featuredPairs.map((p) => pairSlug(p.base, p.quote));

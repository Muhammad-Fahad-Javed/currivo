export interface GuideSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  updated: string;
  sections: GuideSection[];
  relatedTools?: { href: string; label: string }[];
}

export const guides: Guide[] = [
  {
    slug: "how-currency-conversion-works",
    title: "How Currency Conversion Works",
    description:
      "A plain-language walkthrough of how exchange rates are set, how conversion math actually works, and why the number you see isn't always the number you get.",
    updated: "2026",
    sections: [
      {
        heading: "The basic idea",
        paragraphs: [
          "Currency conversion is simply expressing an amount of one currency in terms of another, using an exchange rate — the price of one currency stated in units of another. If 1 US Dollar equals 279 Pakistani Rupees, then converting $100 means multiplying by that rate to get an estimated 27,900 Rupees.",
          "The rate itself isn't fixed. Most major currencies, including the ones Currivo tracks, float freely, meaning their value shifts continuously based on how much of each currency people want to buy or sell at any moment.",
        ],
      },
      {
        heading: "Where the rate comes from",
        paragraphs: [
          "Behind the scenes, banks and large financial institutions trade currencies with each other in enormous volumes, around the clock, in what's called the interbank or wholesale market. The midpoint between what buyers and sellers are willing to trade at is the mid-market rate — the rate you'll usually see quoted in financial news and on tools like Currivo.",
          "Retail providers — your bank, a money transfer app, a currency exchange counter — don't give you the mid-market rate directly. They add a margin on top, which is how they cover their costs and make a profit on the transaction.",
        ],
      },
      {
        heading: "Why your bank's number looks different",
        paragraphs: [
          "If Currivo shows 1 USD = 279.00 PKR but your bank offers 274.50, that gap isn't an error — it's the bank's margin. Some providers are more competitive than others, and it's worth comparing a few before a large transfer, especially internationally.",
        ],
        list: [
          "Compare the final amount received, not just the advertised rate",
          "Ask about flat fees on top of the exchange margin",
          "Larger transfers sometimes get better rates — ask if there's a threshold",
        ],
      },
    ],
    relatedTools: [
      { href: "/converter", label: "Currency Converter" },
      { href: "/guides/mid-market-exchange-rate", label: "What Is a Mid-Market Exchange Rate?" },
    ],
  },
  {
    slug: "usd-to-pkr-guide",
    title: "How to Convert USD to PKR",
    description:
      "Everything to know before converting US Dollars to Pakistani Rupees, from how the rate is set to what actually affects the amount you receive.",
    updated: "2026",
    sections: [
      {
        heading: "Start with the mid-market rate",
        paragraphs: [
          "The fastest way to get an indicative USD to PKR figure is Currivo's converter, which uses the current mid-market rate. This is a useful reference point, but it's rarely the exact rate a bank or exchange company will give you.",
        ],
      },
      {
        heading: "What actually moves this rate",
        paragraphs: [
          "USD/PKR is shaped by Pakistan's foreign exchange reserves, State Bank of Pakistan policy, import and export demand for Dollars, and remittance flows from Pakistanis working abroad. US Federal Reserve interest rate decisions also matter, since they influence global demand for Dollars generally.",
        ],
      },
      {
        heading: "Getting the best rate for a real transfer",
        paragraphs: [
          "If you're sending money rather than just checking a price, compare a few providers — banks, dedicated remittance services, and licensed exchange companies can all quote different rates and fees for the same transfer.",
        ],
        list: [
          "Compare the total amount that arrives, not the headline rate",
          "Check whether the fee is flat, percentage-based, or built into the rate",
          "For large or recurring transfers, ask if a better rate is available",
        ],
      },
    ],
    relatedTools: [
      { href: "/usd-to-pkr", label: "USD to PKR Converter" },
      { href: "/freelancer-calculator", label: "Freelancer Calculator" },
    ],
  },
  {
    slug: "gbp-to-pkr-guide",
    title: "GBP to PKR: What to Know",
    description: "A guide to converting British Pounds to Pakistani Rupees, including what drives the rate and how to compare transfer options.",
    updated: "2026",
    sections: [
      {
        heading: "A major remittance corridor",
        paragraphs: [
          "The UK is home to one of the largest Pakistani diaspora communities in the world, which makes GBP to PKR one of the most consistently searched currency pairs — for remittances, tuition payments, and property purchases.",
        ],
      },
      {
        heading: "What moves the rate",
        paragraphs: [
          "GBP/PKR reflects both UK-side factors — Bank of England policy, UK inflation and growth data — and Pakistan-side factors like reserves and import demand. Because it's a cross pair (not directly quoted against a single currency), it can occasionally show more day-to-day movement than a simpler pair.",
        ],
      },
      {
        heading: "Choosing how to send money",
        paragraphs: [
          "Dedicated remittance apps often quote rates closer to the mid-market rate than traditional banks, but always compare the amount that actually arrives after any fee, not just the rate on the screen.",
        ],
      },
    ],
    relatedTools: [{ href: "/gbp-to-pkr", label: "GBP to PKR Converter" }],
  },
  {
    slug: "eur-to-pkr-guide",
    title: "EUR to PKR: What to Know",
    description: "How the Euro to Pakistani Rupee rate is determined and what to consider before converting or sending money.",
    updated: "2026",
    sections: [
      {
        heading: "A rate shaped by two markets",
        paragraphs: [
          "EUR/PKR is influenced by both Eurozone conditions — European Central Bank policy, inflation, trade data — and Pakistan-specific factors like currency reserves and import demand. Because Euro-to-Rupee trades are typically priced through the US Dollar behind the scenes, EUR/PKR can also reflect movement in EUR/USD.",
        ],
      },
      {
        heading: "Practical tips",
        paragraphs: [
          "Whether you're paying a supplier, receiving payment from a European client, or sending money to family, compare the final converted amount across a couple of providers rather than relying on a single quoted rate.",
        ],
      },
    ],
    relatedTools: [{ href: "/eur-to-pkr", label: "EUR to PKR Converter" }],
  },
  {
    slug: "exchange-rate-guide",
    title: "Why Exchange Rates Change",
    description: "The main forces that push currency values up and down, explained without the jargon.",
    updated: "2026",
    sections: [
      {
        heading: "Supply, demand, and everything that shapes it",
        paragraphs: [
          "At the simplest level, a currency's value moves based on how much of it people want to buy versus sell at any given moment. But that supply and demand is itself shaped by a handful of recurring forces.",
        ],
      },
      {
        heading: "The main drivers",
        paragraphs: ["A few factors show up again and again across almost every currency pair:"],
        list: [
          "Interest rates — higher rates tend to attract foreign investment, increasing demand for a currency",
          "Inflation — persistently high inflation tends to weaken a currency over time",
          "Trade balance — countries that export more than they import often see steadier currency demand",
          "Political and economic stability — uncertainty tends to push investors toward currencies seen as safer",
          "Central bank intervention — some central banks actively manage their currency's value",
        ],
      },
      {
        heading: "Why rates never sit still",
        paragraphs: [
          "Because these factors are constantly shifting — a data release, a policy announcement, a shift in global sentiment — exchange rates move continuously during market hours. That's why Currivo always shows exactly when a rate was last updated instead of presenting it as fixed.",
        ],
      },
    ],
    relatedTools: [{ href: "/historical-rates", label: "Historical Rates" }],
  },
  {
    slug: "mid-market-exchange-rate",
    title: "What Is a Mid-Market Exchange Rate?",
    description: "Understanding the reference rate used by banks — and why it's rarely the rate offered to consumers.",
    updated: "2026",
    sections: [
      {
        heading: "The midpoint of the wholesale market",
        paragraphs: [
          "In the wholesale currency market, there's a price at which banks and institutions are willing to buy a currency, and a slightly different price at which they're willing to sell it. The mid-market rate is the exact midpoint between those two — the most neutral, commonly cited reference point for what a currency is 'really' worth at that moment.",
        ],
      },
      {
        heading: "Why it matters for you",
        paragraphs: [
          "Retail providers rarely offer the mid-market rate directly. Instead, they build in a margin above it — meaning you receive less of the destination currency (or pay more of your own) than the mid-market figure alone would suggest.",
          "Currivo shows mid-market rates because they're a consistent, transparent baseline for comparison — not because they represent exactly what you'll be offered by any single provider.",
        ],
      },
    ],
    relatedTools: [{ href: "/converter", label: "Currency Converter" }],
  },
  {
    slug: "currency-conversion-fees",
    title: "Understanding Currency Conversion Fees",
    description: "The different ways currency conversion actually costs you money, beyond the number on the screen.",
    updated: "2026",
    sections: [
      {
        heading: "It's rarely just one fee",
        paragraphs: [
          "When you convert money — through a bank, card, or transfer app — the total cost usually comes from more than one source, and providers aren't always upfront about all of them.",
        ],
      },
      {
        heading: "Where the cost hides",
        paragraphs: ["A few common places conversion costs show up:"],
        list: [
          "Exchange rate margin — a markup added on top of the mid-market rate",
          "Flat transfer or transaction fees — a fixed charge regardless of amount",
          "Foreign transaction fees on cards — often 1-3% for purchases in another currency",
          "ATM withdrawal fees abroad — sometimes charged by both your bank and the ATM operator",
        ],
      },
      {
        heading: "How to compare fairly",
        paragraphs: [
          "The only reliable way to compare providers is to check the total amount that actually arrives (for a transfer) or gets charged (for a purchase) — not the advertised rate or fee in isolation, since providers can shift cost between the two.",
        ],
      },
    ],
    relatedTools: [
      { href: "/shopping-currency-calculator", label: "Shopping Calculator" },
      { href: "/freelancer-calculator", label: "Freelancer Calculator" },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

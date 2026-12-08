import type { CmsStoreData } from "./types";

export const initialCmsSeed: CmsStoreData = {
  categories: [
    {
      slug: "currency-exchange",
      name: "Currency Exchange",
      description: "Practical breakdowns of mid-market benchmarks, spreads, and major currency pairs.",
    },
    {
      slug: "personal-finance",
      name: "Personal Finance",
      description: "Managing cross-border earnings, budgets, and purchasing power across currencies.",
    },
    {
      slug: "freelancer-finance",
      name: "Freelancer Finance",
      description: "Invoicing international clients, estimating net payouts, and setting global rates.",
    },
    {
      slug: "international-payments",
      name: "International Payments",
      description: "Understanding wire fees, FX markups, and comparing total transfer costs.",
    },
    {
      slug: "travel-money",
      name: "Travel Money",
      description: "Smart budgeting, card conversion rules, and cash planning before flying abroad.",
    },
    {
      slug: "financial-calculators",
      name: "Financial Calculators",
      description: "How to model salaries, hourly rates, inflation, and retail costs accurately.",
    },
    {
      slug: "currency-education",
      name: "Currency Education",
      description: "Clear explainers on central banks, exchange-rate drivers, and monetary mechanics.",
    },
  ],
  authors: [
    {
      id: "editorial-desk",
      name: "Currivo Editorial Desk",
      role: "Financial Research & Tools Team",
      bio: "Produces verified, plain-language documentation and guides on exchange rates, cross-border pricing, and personal finance calculations.",
    },
    {
      id: "tariq-mahmood",
      name: "Tariq Mahmood",
      role: "FX & Remittance Analyst",
      bio: "Covers South Asian and Gulf remittance corridors, freelancer payout mechanics, and interbank vs. retail spread behavior.",
    },
    {
      id: "camila-ferreira",
      name: "Camila Ferreira",
      role: "Cross-Border Finance Editor",
      bio: "Focuses on USD/BRL remote-work income, Latin American FX spreads, and multi-currency salary planning.",
    },
  ],
  articles: [
    {
      id: "art-1",
      slug: "how-to-convert-usd-to-pkr",
      title: "How to Convert USD to PKR: Interbank Rates, Spreads, and Net Payouts",
      excerpt:
        "A practical guide to checking the USD/PKR mid-market benchmark, estimating what banks and payout apps actually deliver, and avoiding hidden conversion markups.",
      categorySlug: "currency-exchange",
      tags: ["USD to PKR", "Pakistan", "Remittances", "Freelancers"],
      authorId: "tariq-mahmood",
      featuredImage: "/images/editorial/usd-pkr-corridor.jpg",
      featuredImageAlt: "US Dollar banknotes prepared for international currency exchange",
      status: "published",
      publishedAt: "2026-10-12T09:00:00.000Z",
      updatedAt: "2026-11-28T10:00:00.000Z",
      seoTitle: "How to Convert USD to PKR Accurately (Rates, Spreads & Fees)",
      metaDescription:
        "Learn how USD to PKR conversion works, why bank and remittance quotes differ from the mid-market rate, and how to calculate your real net payout.",
      focusKeyword: "convert USD to PKR",
      readingTimeMinutes: 5,
      featured: true,
      content: `## Start with the indicative mid-market rate

Whenever you look up **USD to PKR**, the baseline number shown on financial tickers and on Currivo Exchange is the **indicative mid-market rate**—the midpoint between wholesale buy and sell prices traded by financial institutions.

Use this formula to check your baseline conversion:

\`\`\`
Gross PKR = USD Amount × Mid-Market USD/PKR Rate
\`\`\`

For example, if you convert **\$1,000 USD** at an indicative rate of **278.50 PKR**, the baseline figure is **278,500 PKR** before any provider fee or spread.

## Why your bank or app delivers less

Banks, card networks, and payout platforms rarely settle retail transfers at the pure mid-market rate. Two separate costs usually apply:

1. **Exchange-rate spread (markup):** A percentage margin subtracted from the mid-market rate (commonly 1% to 3.5% depending on the channel).
2. **Flat or percentage payout fees:** Fixed wire charges, intermediary bank deductions, or platform withdrawal fees.

## Step-by-step comparison checklist

- Check the live benchmark first on our [USD to PKR Converter](/convert/usd-to-pkr).
- Calculate the percentage difference between the mid-market rate and your provider's quoted rate using the [Percentage Calculator](/tools/percentage-calculator).
- If you bill international clients regularly, model platform deductions alongside conversion spreads in the [Freelancer Income Calculator](/tools/freelancer-calculator).

> Never compare providers by advertised "zero fee" claims alone—always compare the exact final PKR amount that lands in your account.`,
    },
    {
      id: "art-2",
      slug: "how-exchange-rates-work",
      title: "How Exchange Rates Work: Floating Currencies, Pegs, and Cross Pairs",
      excerpt:
        "Understand how currency values are priced globally, the difference between floating and pegged regimes, and how cross-currency rates are derived.",
      categorySlug: "currency-education",
      tags: ["Exchange Rates", "Mid-Market", "Macroeconomics"],
      authorId: "editorial-desk",
      featuredImage: "/images/editorial/exchange-rates-city.jpg",
      featuredImageAlt: "Aerial view of an international financial capital at dusk",
      status: "published",
      publishedAt: "2026-10-18T09:00:00.000Z",
      updatedAt: "2026-11-25T10:00:00.000Z",
      seoTitle: "How Currency Exchange Rates Work — A Clear Guide",
      metaDescription:
        "A clear explanation of floating vs. pegged exchange rates, bid-ask spreads, and how cross-currency quotes are calculated.",
      focusKeyword: "how exchange rates work",
      readingTimeMinutes: 5,
      featured: true,
      content: `## What an exchange rate actually measures

An exchange rate is the price of one unit of a **base currency** expressed in units of a **quote currency**. In the pair \`USD/BRL\`, USD is the base currency and BRL is the quote currency.

## Floating vs. pegged currencies

- **Free-floating currencies (USD, EUR, GBP, JPY, BRL):** Determined continuously by global supply, demand, interest-rate expectations, and capital flows.
- **Managed or pegged currencies (AED, SAR):** Tied at a fixed ratio to an anchor currency (such as the US Dollar) by central bank reserves and policy commitments.

## How cross rates are computed

Not every pair trades directly in deep volume. Instead, platforms frequently compute cross pairs such as \`EUR/PKR\` through the US Dollar:

\`\`\`
EUR/PKR = EUR/USD × USD/PKR
\`\`\`

You can inspect live cross rates across 36 currencies in the [Exchange Rates Directory](/rates) or compare historical ECB movements on the [Currency Comparison Tool](/tools/currency-comparison).`,
    },
    {
      id: "art-3",
      slug: "how-to-calculate-international-transfer-fees",
      title: "How to Calculate International Transfer Fees (Including Hidden FX Markups)",
      excerpt:
        "A flat wire fee is only half the cost. Learn how to compute the hidden exchange-rate spread and find the true total cost of an international transfer.",
      categorySlug: "international-payments",
      tags: ["Transfer Fees", "FX Markup", "Remittances"],
      authorId: "editorial-desk",
      featuredImage: "/images/editorial/international-transfers.jpg",
      featuredImageAlt: "Financial documents and calculator used to compare transfer fees",
      status: "published",
      publishedAt: "2026-10-25T09:00:00.000Z",
      updatedAt: "2026-11-30T10:00:00.000Z",
      seoTitle: "How to Calculate International Transfer Fees & Hidden FX Spreads",
      metaDescription:
        "Calculate the true cost of sending money abroad by combining upfront transfer fees with hidden exchange-rate markups.",
      focusKeyword: "international transfer fees",
      readingTimeMinutes: 4,
      featured: true,
      content: `## The two layers of cross-border transfer cost

Most senders look only at the upfront wire or app fee. In practice, total cost equals:

\`\`\`
Total Cost = Explicit Fee + Hidden FX Spread Cost
\`\`\`

Suppose you send **\$2,000 USD** to Europe when the mid-market rate is **0.9200 EUR**. A pure mid-market conversion equals **1,840.00 EUR**. If a bank charges a **\$25 wire fee** and quotes **0.8950 EUR**, you actually receive \`1,975 × 0.8950 = 1,767.63 EUR\`—an effective cost of **72.37 EUR** (nearly **3.9%**), even though the visible fee looked like \$25.

## Run the exact math before you send

Use our [International Transfer Fee Calculator](/tools/transfer-fee-calculator) to input your amount, upfront fee, and quoted rate side by side against the indicative mid-market benchmark.`,
    },
    {
      id: "art-4",
      slug: "currency-conversion-for-freelancers",
      title: "Currency Conversion for Freelancers: Protecting Take-Home Pay",
      excerpt:
        "How remote professionals billing in USD, EUR, or GBP can model platform commissions, FX spreads, and withdrawal timing accurately.",
      categorySlug: "freelancer-finance",
      tags: ["Freelancers", "USD to PKR", "USD to BRL", "Remote Work"],
      authorId: "tariq-mahmood",
      featuredImage: "/images/editorial/freelancer-remote.jpg",
      featuredImageAlt: "Remote professionals collaborating with laptops in a modern workspace",
      status: "published",
      publishedAt: "2026-11-02T09:00:00.000Z",
      updatedAt: "2026-12-01T10:00:00.000Z",
      seoTitle: "Currency Conversion for Freelancers: Model Fees & Net Pay",
      metaDescription:
        "Practical math for international freelancers billing in USD, EUR, or GBP: platform fees, withdrawal spreads, and local payout planning.",
      focusKeyword: "currency conversion for freelancers",
      readingTimeMinutes: 5,
      featured: false,
      content: `## Why gross invoice value isn't your real rate

When you invoice **\$2,500 USD** from Pakistan, Brazil, or anywhere else, three deductions stand between your invoice and your local bank balance:

1. **Marketplace or processor fee** (e.g., 5%–10% on platforms or 2.9% + \$0.30 on card invoices).
2. **Incoming wire or intermediary SWIFT fee** (\$10–\$35 flat).
3. **Currency conversion markup** (often 1%–3% off the mid-market rate).

## Build a repeatable pricing buffer

Instead of absorbing every spread yourself, verify your effective hourly margin with our [Hourly Rate Calculator](/tools/hourly-rate-calculator) and estimate net local payouts using the [Freelancer Income Calculator](/tools/freelancer-calculator).`,
    },
    {
      id: "art-5",
      slug: "how-to-calculate-freelance-hourly-rate",
      title: "How to Calculate Your Freelance Hourly Rate for International Clients",
      excerpt:
        "Turn your target annual take-home income, non-billable hours, taxes, and business expenses into a sustainable international hourly rate.",
      categorySlug: "freelancer-finance",
      tags: ["Hourly Rate", "Freelancers", "Pricing"],
      authorId: "camila-ferreira",
      featuredImage: "/images/editorial/freelance-hourly.jpg",
      featuredImageAlt: "Independent freelancer working on a laptop at a wooden desk",
      status: "published",
      publishedAt: "2026-11-08T09:00:00.000Z",
      updatedAt: "2026-12-02T10:00:00.000Z",
      seoTitle: "How to Calculate Your Freelance Hourly Rate (With Formula)",
      metaDescription:
        "Calculate a sustainable freelance hourly rate accounting for vacation, non-billable admin hours, business expenses, and tax buffers.",
      focusKeyword: "freelance hourly rate",
      readingTimeMinutes: 5,
      featured: false,
      content: `## Why dividing a salary by 2,080 hours underprices your work

Full-time employees receive paid holidays, equipment, and employer-covered benefits. Freelancers do not bill every hour they work—admin, proposals, invoicing, and unpaid time off typically reduce billable utilization to **60%–75%** of total work hours.

## The core hourly formula

\`\`\`
Required Hourly Rate = (Target Net Income + Annual Expenses + Tax Reserve) ÷ Annual Billable Hours
\`\`\`

Plug your target monthly or annual income, working weeks per year, and billable hours per week into the [Hourly Rate Calculator](/tools/hourly-rate-calculator) and view it converted into USD, EUR, GBP, BRL, or PKR.`,
    },
    {
      id: "art-6",
      slug: "understanding-currency-exchange-markups",
      title: "Understanding Currency Exchange Markups: Spreads Explained",
      excerpt:
        "Learn how to measure the percentage markup hidden inside a quoted exchange rate and spot unfavorable weekend or airport rates.",
      categorySlug: "currency-exchange",
      tags: ["FX Spread", "Markup", "Banking"],
      authorId: "editorial-desk",
      featuredImage: "/images/editorial/fx-markups-banking.jpg",
      featuredImageAlt: "Payment card and laptop during an online currency checkout",
      status: "published",
      publishedAt: "2026-11-12T09:00:00.000Z",
      updatedAt: "2026-12-03T10:00:00.000Z",
      seoTitle: "Understanding Currency Exchange Markups & Hidden Spreads",
      metaDescription:
        "How currency providers embed markups inside exchange rates, how to calculate the exact spread percentage, and how to compare offers.",
      focusKeyword: "currency exchange markup",
      readingTimeMinutes: 4,
      featured: false,
      content: `## Measuring an exchange-rate markup

To measure the markup on any quoted rate:

\`\`\`
Markup (%) = |Mid-Market Rate − Quoted Rate| ÷ Mid-Market Rate × 100
\`\`\`

If the mid-market rate for **USD/BRL** is **5.80** and a counter offers **5.45**, the markup is \`|5.80 − 5.45| ÷ 5.80 × 100 = 6.03%\`—even if the counter advertises "no commission."

Use our [Exchange Rate Calculator](/tools/exchange-rate-calculator) to preview conversions across custom provider spreads before committing to a transaction.`,
    },
    {
      id: "art-7",
      slug: "how-to-budget-for-international-travel",
      title: "How to Budget for International Travel Across Multiple Currencies",
      excerpt:
        "A structured framework for planning daily spending, separating fixed bookings from local cash needs, and avoiding dynamic currency conversion traps.",
      categorySlug: "travel-money",
      tags: ["Travel Money", "Budgeting", "DCC"],
      authorId: "camila-ferreira",
      featuredImage: "/images/editorial/travel-airport.jpg",
      featuredImageAlt: "Commercial aircraft wing above clouds during an international flight",
      status: "published",
      publishedAt: "2026-11-16T09:00:00.000Z",
      updatedAt: "2026-12-03T10:00:00.000Z",
      seoTitle: "How to Budget for International Travel Without Overpaying on FX",
      metaDescription:
        "Plan daily trip budgets in foreign currency, avoid dynamic currency conversion at card terminals, and estimate total trip costs accurately.",
      focusKeyword: "travel money budget",
      readingTimeMinutes: 4,
      featured: false,
      content: `## Separate pre-booked costs from daily local spending

Flights and hotels are usually charged in advance, while meals, transit, museum tickets, and tips happen in local currency day to day. Start by estimating your daily local budget in the [Travel Money Calculator](/tools/travel-money-calculator).

## Always pay in the local currency at card terminals

When a terminal or ATM abroad asks whether you want to be charged in your **home currency** or the **local currency**, choose the **local currency**. Paying in your home currency triggers Dynamic Currency Conversion (DCC), which frequently applies a 4%–8% markup.`,
    },
    {
      id: "art-8",
      slug: "what-causes-currency-fluctuations",
      title: "What Causes Currency Fluctuations? 6 Key Macroeconomic Forces",
      excerpt:
        "From central bank interest-rate decisions to inflation surprises and trade balances—what actually moves exchange rates day to day.",
      categorySlug: "currency-education",
      tags: ["Central Banks", "Inflation", "Macroeconomics"],
      authorId: "editorial-desk",
      featuredImage: "/images/editorial/global-trade-shipping.jpg",
      featuredImageAlt: "International container shipping port representing global trade flows",
      status: "published",
      publishedAt: "2026-11-20T09:00:00.000Z",
      updatedAt: "2026-12-04T10:00:00.000Z",
      seoTitle: "What Causes Currency Fluctuations? Key Factors Explained",
      metaDescription:
        "Explore the six primary economic forces behind exchange rate movements: interest rates, inflation, trade flows, fiscal outlook, reserves, and risk sentiment.",
      focusKeyword: "causes currency fluctuations",
      readingTimeMinutes: 5,
      featured: false,
      content: `## Six forces behind exchange-rate movement

| Factor | Typical Impact on Currency |
|---|---|
| Higher real interest rates | Attracts capital inflows, often supporting the currency |
| Persistent high inflation | Erodes purchasing power, often pressuring the currency downward |
| Current-account surplus | Generates net foreign demand for domestic currency |
| Foreign reserve buffers | Strengthens central bank capacity to smooth volatility |
| Commodity price cycles | Strongly moves exporters such as BRL, AUD, and CAD |
| Global risk-off sentiment | Tends to strengthen USD, CHF, and JPY |

Explore real historical ECB series across 7 days to 1 year on [Historical Rates](/historical-rates).`,
    },
    {
      id: "art-9",
      slug: "how-to-compare-currency-exchange-rates",
      title: "How to Compare Currency Exchange Rates Fairly Across Providers",
      excerpt:
        "A repeatable method to compare banks, digital wallets, and remittance companies on a single metric: net recipient payout.",
      categorySlug: "personal-finance",
      tags: ["Comparison", "Transfer Providers", "Fees"],
      authorId: "tariq-mahmood",
      featuredImage: "/images/editorial/business-meeting.jpg",
      featuredImageAlt: "International business team reviewing financial comparisons in a meeting",
      status: "published",
      publishedAt: "2026-11-24T09:00:00.000Z",
      updatedAt: "2026-12-04T10:00:00.000Z",
      seoTitle: "How to Compare Currency Exchange Rates Across Providers",
      metaDescription:
        "Compare banks and transfer apps fairly using net recipient payout, effective rate, and total spread vs. the mid-market benchmark.",
      focusKeyword: "compare currency exchange rates",
      readingTimeMinutes: 4,
      featured: false,
      content: `## One rule: compare net payout at the same minute

Exchange rates shift throughout the day, so compare two providers within a few minutes of each other using the exact same send amount. Ask: **how many units of the destination currency actually arrive?**

Use the [Transfer Fee Calculator](/tools/transfer-fee-calculator) and [Currency Comparison Tool](/tools/currency-comparison) to benchmark any provider quote against live indicative market pricing.`,
    },
    {
      id: "art-10",
      slug: "how-to-calculate-salary-in-another-currency",
      title: "How to Calculate Your Salary in Another Currency (And Compare Offers)",
      excerpt:
        "Convert hourly, weekly, monthly, and annual compensation across currencies accurately—and factor in purchasing power and tax differences.",
      categorySlug: "financial-calculators",
      tags: ["Salary", "Remote Work", "Compensation"],
      authorId: "camila-ferreira",
      featuredImage: "/images/editorial/salary-planning.jpg",
      featuredImageAlt: "Financial planning desk with laptop and printed compensation analysis",
      status: "published",
      publishedAt: "2026-11-28T09:00:00.000Z",
      updatedAt: "2026-12-05T10:00:00.000Z",
      seoTitle: "How to Calculate Your Salary in Another Currency",
      metaDescription:
        "Convert annual, monthly, weekly, and hourly salary offers across currencies and evaluate net compensation beyond the headline rate.",
      focusKeyword: "calculate salary in another currency",
      readingTimeMinutes: 4,
      featured: false,
      content: `## Standardizing pay periods first

Before comparing a monthly offer in BRL or PKR against an annual offer in USD or EUR, convert both to the same annual baseline using your real paid weeks and weekly hours.

Test different work-week assumptions with our [Salary Currency Converter](/tools/salary-converter) and [Monthly Income Calculator](/tools/monthly-income-calculator).`,
    },
    {
      id: "art-11",
      slug: "usd-to-brl-guide-for-remote-workers",
      title: "USD to BRL for Brazilian Remote Workers: Spreads, IOF, and Budgeting",
      excerpt:
        "Key currency considerations for software engineers, designers, and consultants in Brazil receiving USD compensation.",
      categorySlug: "freelancer-finance",
      tags: ["USD to BRL", "Brazil", "Remote Work"],
      authorId: "camila-ferreira",
      featuredImage: "/images/editorial/brazil-remote-work.jpg",
      featuredImageAlt: "Rio de Janeiro skyline in Brazil representing the USD to BRL corridor",
      status: "published",
      publishedAt: "2026-12-01T09:00:00.000Z",
      updatedAt: "2026-12-06T10:00:00.000Z",
      seoTitle: "USD to BRL Guide for Remote Workers in Brazil",
      metaDescription:
        "How USD to BRL exchange spreads affect Brazilian remote professionals, plus tools to track ECB historical trends and net monthly BRL income.",
      focusKeyword: "USD to BRL remote workers",
      readingTimeMinutes: 4,
      featured: false,
      content: `## Tracking USD/BRL volatility in your monthly budget

Because USD/BRL responds quickly to both Banco Central do Brasil rate expectations and US Treasury yields, remote professionals paid in dollars often build a conservative FX budget buffer rather than spending at peak spot highs.

Check today's indicative benchmark on [USD to BRL Converter](/convert/usd-to-brl) and inspect 90-day or 1-year trends in our [Historical Rates Explorer](/historical-rates).`,
    },
  ],
  faqs: [
    {
      id: "faq-1",
      question: "What is a currency exchange rate?",
      answer:
        "An exchange rate is the price of one currency expressed in another—for example, how many Pakistani Rupees or Brazilian Reais 1 US Dollar converts to. Most major currencies float continuously based on global supply, demand, interest rates, and capital flows.",
      linkLabel: "Read how exchange rates work",
      linkHref: "/blog/how-exchange-rates-work",
      order: 1,
      published: true,
    },
    {
      id: "faq-2",
      question: "How does Currivo Exchange calculate conversions?",
      answer:
        "Currivo Exchange multiplies your entered amount by the latest indicative mid-market rate from our rate provider. The mid-market rate is the midpoint between wholesale buy and sell prices before any bank, card, or remittance markup is added.",
      linkLabel: "Open the Currency Converter",
      linkHref: "/tools/currency-converter",
      order: 2,
      published: true,
    },
    {
      id: "faq-3",
      question: "How often are exchange rates updated?",
      answer:
        "Rates are cached and refreshed periodically from our third-party exchange-rate provider (every 5 minutes for live snapshots, and daily business-day series for ECB historical charts). Every conversion displays the provider's update timestamp.",
      linkLabel: "Read our Data Sources & Methodology",
      linkHref: "/data-sources",
      order: 3,
      published: true,
    },
    {
      id: "faq-4",
      question: "Why does my bank or transfer app show a different rate?",
      answer:
        "Banks, card issuers, and remittance services add an exchange-rate spread on top of the mid-market benchmark and may also charge a flat or percentage fee. Comparing total delivered payout lets you see the real cost.",
      linkLabel: "Try the Transfer Fee Calculator",
      linkHref: "/tools/transfer-fee-calculator",
      order: 4,
      published: true,
    },
    {
      id: "faq-5",
      question: "Are the historical charts available for every currency pair?",
      answer:
        "Historical charts use European Central Bank reference rates via Frankfurter, covering 30 major currencies including USD, EUR, GBP, BRL, INR, CAD, AUD, and JPY. Currencies outside ECB reference coverage (such as PKR, AED, or SAR) display an explicit notice rather than fabricated data.",
      linkLabel: "Explore Historical Rates",
      linkHref: "/historical-rates",
      order: 5,
      published: true,
    },
    {
      id: "faq-6",
      question: "Can I send money directly through Currivo Exchange?",
      answer:
        "No. Currivo Exchange is an independent financial information and calculator platform, not a bank, broker, or money transfer operator. Use our tools to verify benchmarks and estimate fees before transacting with a licensed provider.",
      linkLabel: "Read our Financial Disclaimer",
      linkHref: "/disclaimer",
      order: 6,
      published: true,
    },
  ],
  navigation: [
    { id: "nav-1", label: "Convert", href: "/tools/currency-converter", order: 1, visible: true },
    { id: "nav-2", label: "Rates", href: "/rates", order: 2, visible: true },
    { id: "nav-3", label: "Tools", href: "/tools", order: 3, visible: true },
    { id: "nav-4", label: "Guides", href: "/guides", order: 4, visible: true },
    { id: "nav-5", label: "Blog", href: "/blog", order: 5, visible: true },
  ],
  staticPages: [
    {
      slug: "about",
      eyebrow: "Company",
      title: "About Currivo Exchange",
      summary:
        "An independent global currency intelligence and financial tools platform built for clarity, accuracy, and speed.",
      body: `## Our mission

Currivo Exchange exists to help people **know their money's value** before moving, earning, or spending across borders. Instead of burying calculations behind clutter or inflated promises, every tool pairs live indicative mid-market benchmarks with transparent math.

## Who we serve

- **Freelancers & remote professionals** billing global clients in USD, EUR, or GBP from markets like Pakistan and Brazil.
- **Families & cross-border senders** comparing remittance quotes against wholesale mid-market rates.
- **Travelers & international shoppers** estimating real local costs before card or ATM markups.
- **Businesses & finance teams** checking historical ECB series and multi-currency equivalents.

## Data integrity commitment

Currivo Exchange never invents exchange rates, synthetic historical points, or fabricated statistics. When a provider is temporarily unreachable or a currency falls outside historical ECB coverage, we say so explicitly.`,
      seoTitle: "About Currivo Exchange — Global Currency & Financial Tools",
      metaDescription:
        "Learn what Currivo Exchange is, how we source indicative mid-market rates, and our commitment to transparent financial calculations.",
      updatedAt: "2026-12-01T00:00:00.000Z",
    },
    {
      slug: "editorial-policy",
      eyebrow: "Trust & Governance",
      title: "Editorial Policy",
      summary:
        "How Currivo Exchange researches, writes, reviews, and updates guides, currency pair briefings, and financial calculators.",
      body: `## Editorial independence

All educational articles, currency-corridor notes, and calculator explanations on Currivo Exchange are authored and reviewed independently. Advertisers or third-party data providers do not influence our formulas, explanations, or rate comparisons.

## Standards for accuracy

- **No fabricated claims:** We never publish synthetic market movements, invented user counts, or guaranteed future exchange rates.
- **Clear assumptions:** Every calculator documents its underlying math, rounding behavior, and assumptions (such as 52 weeks/year or compounding inflation).
- **Indicative labeling:** Displayed rates are always labeled as indicative mid-market benchmarks—never guaranteed retail execution quotes.

## Updates and reviews

When central bank policies, tax considerations, or data-provider capabilities change materially, guides are updated with a visible revision timestamp.`,
      seoTitle: "Editorial Policy — Currivo Exchange",
      metaDescription:
        "Currivo Exchange's editorial standards for accuracy, independence, transparent calculator assumptions, and content reviews.",
      updatedAt: "2026-12-01T00:00:00.000Z",
    },
    {
      slug: "data-sources",
      eyebrow: "Methodology",
      title: "Data Sources & Methodology",
      summary:
        "Where Currivo Exchange obtains exchange rates, how caching and decimals work, and what limitations apply.",
      body: `## Indicative spot exchange rates

Live conversion rates are fetched server-side from **open.er-api.com** (or **exchangerate-api.com v6** when configured via \`EXCHANGE_RATE_API_KEY\`). Responses are cached on the server for up to 5 minutes (\`revalidate: 300\`) to balance responsiveness with provider rate limits.

## Historical reference series

Historical exchange-rate charts (7D, 1M, 3M, 6M, and 1Y) are sourced from **Frankfurter**, which publishes European Central Bank (ECB) daily reference rates across 30 major currencies including USD, EUR, GBP, BRL, INR, CAD, AUD, and JPY.

## Decimal & precision rules

- Currency amounts follow standard ISO conventions (e.g., 2 decimals for USD, EUR, GBP, PKR, BRL; 0 decimals for JPY, KRW, IDR; 3 decimals for KWD, OMR).
- Unit exchange rates show 6 decimals below 1, 4 decimals below 10, and 2 decimals at or above 10.

## Known limitations

Indicative mid-market rates are not real-time tick-by-tick trading feeds and do not include bank wire charges, card foreign-transaction fees, or local taxes (such as IOF or withholding taxes).`,
      seoTitle: "Data Sources & Methodology — Currivo Exchange",
      metaDescription:
        "Detailed documentation of Currivo Exchange's rate providers, ECB historical coverage, caching cadence, rounding precision, and limitations.",
      updatedAt: "2026-12-01T00:00:00.000Z",
    },
    {
      slug: "corrections-policy",
      eyebrow: "Accountability",
      title: "Corrections Policy",
      summary:
        "How Currivo Exchange handles factual errors, formula bugs, outdated regulatory notes, and reader-submitted corrections.",
      body: `## Reporting a correction

If you notice an error in a calculator formula, outdated corridor context, broken link, or misleading phrasing, please report it through our [Contact page](/contact) with the page URL and details.

## Review & remediation workflow

1. **Verification:** Our editorial or engineering team verifies the reported calculation or statement against primary sources.
2. **Patch & audit:** Confirmed issues are fixed promptly and logged in our internal audit trail with the update date reflected on the page.
3. **Transparency:** Material formula or methodology corrections are noted clearly so returning readers know what changed.`,
      seoTitle: "Corrections Policy — Currivo Exchange",
      metaDescription:
        "How to report an error on Currivo Exchange and how our team verifies and documents corrections.",
      updatedAt: "2026-12-01T00:00:00.000Z",
    },
  ],
  redirects: [
    { id: "red-1", from: "/converter", to: "/tools/currency-converter", permanent: true, createdAt: "2026-12-01T00:00:00.000Z" },
    { id: "red-2", from: "/freelancer-calculator", to: "/tools/freelancer-calculator", permanent: true, createdAt: "2026-12-01T00:00:00.000Z" },
    { id: "red-3", from: "/salary-converter", to: "/tools/salary-converter", permanent: true, createdAt: "2026-12-01T00:00:00.000Z" },
    { id: "red-4", from: "/travel-money-calculator", to: "/tools/travel-money-calculator", permanent: true, createdAt: "2026-12-01T00:00:00.000Z" },
    { id: "red-5", from: "/shopping-currency-calculator", to: "/tools/shopping-calculator", permanent: true, createdAt: "2026-12-01T00:00:00.000Z" },
    { id: "red-6", from: "/currency-comparison", to: "/tools/currency-comparison", permanent: true, createdAt: "2026-12-01T00:00:00.000Z" },
  ],
  media: [],
  users: [
    {
      id: "usr-admin",
      email: "admin@currivo.local",
      name: "Primary Administrator",
      role: "admin",
      active: true,
      createdAt: "2026-12-01T00:00:00.000Z",
    },
  ],
  auditLogs: [
    {
      id: "log-1",
      timestamp: "2026-12-01T00:00:00.000Z",
      actorEmail: "system",
      actorRole: "admin",
      action: "cms.seed",
      target: "store",
      detail: "Initialized Currivo Exchange editorial CMS store.",
    },
  ],
  homepage: {
    heroEyebrow: "Global Currency Intelligence",
    heroTitle: "The world moves. Your money follows.",
    heroSubtitle:
      "Convert currencies, explore exchange rates and make smarter international money decisions.",
    heroPrimaryLabel: "Open Full Converter",
    heroPrimaryHref: "/tools/currency-converter",
    heroSecondaryLabel: "Explore 36 exchange rates",
    heroSecondaryHref: "/rates",
    heroShowEarth: true,
    defaultAmount: 1000,
    trustStatement:
      "Built for transparent currency clarity—grounded in verifiable reference data, never inflated claims.",
    trustFootnote:
      "Indicative mid-market rates are for informational use only and differ from bank, card, and remittance execution quotes.",
  },
  homepagePairs: [
    { base: "USD", quote: "PKR" },
    { base: "USD", quote: "BRL" },
    { base: "USD", quote: "EUR" },
    { base: "USD", quote: "GBP" },
    { base: "GBP", quote: "PKR" },
    { base: "EUR", quote: "PKR" },
    { base: "EUR", quote: "BRL" },
    { base: "USD", quote: "INR" },
  ],
  toolOverrides: {},
  settings: {
    siteName: "Currivo Exchange",
    tagline: "Know Your Money's Value.",
    description:
      "Convert currencies, explore exchange rates, and make smarter international money decisions with powerful financial tools.",
    contactEmail: "editorial@currivo.exchange",
    defaultBaseCurrency: "USD",
    defaultQuoteCurrency: "PKR",
    announcementBanner: "",
  },
};

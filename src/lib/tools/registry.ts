export interface ToolDefinition {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  category: "Conversion" | "Income & Freelance" | "Travel & Shopping" | "Analysis";
  cardBg: string;
  accentColor: string;
  previewLabel: string;
  previewValue: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  formulaSummary: string;
  exampleSummary: string;
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  relatedGuideLinks: { href: string; label: string }[];
}

export const FINANCIAL_TOOLS: ToolDefinition[] = [
  {
    slug: "currency-converter",
    href: "/tools/currency-converter",
    title: "Currency Converter",
    shortTitle: "Converter",
    category: "Conversion",
    cardBg: "#F5E7E9",
    accentColor: "#8A4655",
    previewLabel: "Live mid-market",
    previewValue: "1 USD → 36 Currencies",
    description: "Convert amounts between 36 world currencies using indicative mid-market exchange rates.",
    seoTitle: "Currency Converter — Convert 36 Currencies at Mid-Market Rates",
    metaDescription:
      "Convert between USD, PKR, BRL, EUR, GBP, AED, INR, and 29+ other currencies with indicative mid-market exchange rates and clear update timestamps.",
    formulaSummary: "Converted Amount = Source Amount × Indicative Mid-Market Rate (Base → Quote)",
    exampleSummary: "Converting $250 USD to PKR at an indicative rate of 278.50 yields ≈ 69,625.00 PKR before provider spreads.",
    faqs: [
      {
        question: "Are the rates shown on this converter mid-market?",
        answer: "Yes. Currivo Exchange displays indicative mid-market rates sourced from our rate provider, before any bank or remittance markup is applied.",
      },
      {
        question: "Why does a real bank transfer return slightly less?",
        answer: "Banks and payment providers add an exchange-rate spread and sometimes a wire fee on top of the mid-market benchmark.",
      },
    ],
    relatedSlugs: ["exchange-rate-calculator", "transfer-fee-calculator", "currency-comparison"],
    relatedGuideLinks: [
      { href: "/guides/how-currency-conversion-works", label: "How Currency Conversion Works" },
      { href: "/blog/how-to-convert-usd-to-pkr", label: "How to Convert USD to PKR" },
    ],
  },
  {
    slug: "exchange-rate-calculator",
    href: "/tools/exchange-rate-calculator",
    title: "Exchange Rate Calculator",
    shortTitle: "Exchange Rate",
    category: "Conversion",
    cardBg: "#F5E7E9",
    accentColor: "#8A4655",
    previewLabel: "Spread model",
    previewValue: "0% vs 2.5% Bank",
    description: "Calculate conversions with custom provider spread simulation, inverse rates, and multi-unit reference tables.",
    seoTitle: "Exchange Rate Calculator — Mid-Market vs. Provider Spread",
    metaDescription:
      "Calculate currency conversions, inverse unit rates, and the exact cost of any bank or exchange spread percentage.",
    formulaSummary: "Effective Rate = Mid-Market Rate × (1 − Spread % / 100); Spread Cost = (Mid-Market − Effective) × Amount",
    exampleSummary: "On $1,000 USD→BRL at 5.80 mid-market with a 2.5% bank spread, the effective rate drops to 5.6550—costing 145.00 BRL.",
    faqs: [
      {
        question: "What is an exchange-rate spread?",
        answer: "A spread is the percentage gap between the wholesale mid-market rate and the retail rate a bank, card, or exchange counter offers you.",
      },
      {
        question: "How is the inverse rate calculated?",
        answer: "The inverse rate is 1 ÷ (Base→Quote rate), showing how many units of the base currency equal 1 unit of the quote currency.",
      },
    ],
    relatedSlugs: ["currency-converter", "transfer-fee-calculator", "percentage-calculator"],
    relatedGuideLinks: [
      { href: "/blog/understanding-currency-exchange-markups", label: "Understanding Currency Exchange Markups" },
      { href: "/guides/mid-market-exchange-rate", label: "What Is a Mid-Market Exchange Rate?" },
    ],
  },
  {
    slug: "freelancer-calculator",
    href: "/tools/freelancer-calculator",
    title: "Freelancer Income Calculator",
    shortTitle: "Freelancer",
    category: "Income & Freelance",
    cardBg: "#E5EFFB",
    accentColor: "#24558B",
    previewLabel: "Net payout example",
    previewValue: "$1,500 → $1,340 net",
    description: "Estimate net take-home payout after marketplace fees, fixed deductions, FX spread, and currency conversion.",
    seoTitle: "Freelancer Income Calculator — Net Payout After Fees & FX",
    metaDescription:
      "Estimate what lands in your local bank account from international freelance invoices after platform fees, fixed deductions, and currency conversion.",
    formulaSummary: "Net Payout = ((Gross − Gross × Platform Fee% − Fixed Fees) × Mid-Market Rate × (1 − FX Spread%))",
    exampleSummary: "A $1,500 invoice with a 10% platform fee ($150), $10 withdrawal fee, and 1.5% FX spread nets $1,340 before FX, then converts at 98.5% of spot.",
    faqs: [
      {
        question: "Should I include withdrawal fees under fixed fees?",
        answer: "Yes—enter any flat wire fee, Payoneer/Wise fixed charge, or intermediary deduction in the fixed fee field using your invoice currency.",
      },
      {
        question: "Does this calculator include local income taxes?",
        answer: "No. Local tax obligations vary by jurisdiction and filing status, so treat the result as pre-tax net payout.",
      },
    ],
    relatedSlugs: ["hourly-rate-calculator", "monthly-income-calculator", "salary-converter"],
    relatedGuideLinks: [
      { href: "/blog/currency-conversion-for-freelancers", label: "Currency Conversion for Freelancers" },
      { href: "/blog/usd-to-brl-guide-for-remote-workers", label: "USD to BRL for Brazilian Remote Workers" },
    ],
  },
  {
    slug: "salary-converter",
    href: "/tools/salary-converter",
    title: "Salary Currency Converter",
    shortTitle: "Salary",
    category: "Income & Freelance",
    cardBg: "#F8EDD8",
    accentColor: "#805B22",
    previewLabel: "Annualized view",
    previewValue: "$60k/yr = $5k/mo",
    description: "Compare compensation across hourly, weekly, monthly, and annual pay periods in another currency.",
    seoTitle: "Salary Currency Converter — Hourly, Monthly & Yearly Compensation",
    metaDescription:
      "Convert hourly, weekly, monthly, or annual salaries across 36 currencies with customizable hours per week and paid weeks per year.",
    formulaSummary: "Annual Salary = Hourly × Hours/Week × Paid Weeks/Year (or Monthly × 12); Target Annual = Annual × Exchange Rate",
    exampleSummary: "An offer of $72,000 USD/year equals $6,000/month or $34.62/hour on a 40-hour, 52-week schedule—then converts at the live spot rate.",
    faqs: [
      {
        question: "Can I adjust hours per week or paid weeks per year?",
        answer: "Yes. Adjust weekly hours and paid weeks to match 35-hour European schedules, 48-week contracts, or standard 40×52 full-time schedules.",
      },
      {
        question: "Does salary conversion account for cost of living?",
        answer: "This tool converts nominal monetary value using indicative FX rates; local purchasing power and tax brackets differ by country.",
      },
    ],
    relatedSlugs: ["monthly-income-calculator", "hourly-rate-calculator", "freelancer-calculator"],
    relatedGuideLinks: [
      { href: "/blog/how-to-calculate-salary-in-another-currency", label: "How to Calculate Your Salary in Another Currency" },
    ],
  },
  {
    slug: "travel-money-calculator",
    href: "/tools/travel-money-calculator",
    title: "Travel Money Calculator",
    shortTitle: "Travel Money",
    category: "Travel & Shopping",
    cardBg: "#E1F1EC",
    accentColor: "#246A54",
    previewLabel: "Trip budget",
    previewValue: "10d × $120 + 10%",
    description: "Budget daily trip spending, add a contingency buffer, and convert total travel cash into destination currency.",
    seoTitle: "Travel Money Calculator — Daily Trip Budget & Currency Estimator",
    metaDescription:
      "Plan your international trip budget by trip duration, daily allowance, optional contingency buffer, and destination currency.",
    formulaSummary: "Total Home Budget = Days × Daily Spend × (1 + Contingency %); Destination Total = Total Home Budget × Exchange Rate",
    exampleSummary: "A 10-day trip at $120/day with a 10% buffer budgets $1,320 USD total, converted to your destination currency at today's indicative rate.",
    faqs: [
      {
        question: "Why should I choose local currency at foreign card terminals?",
        answer: "Choosing your home currency triggers Dynamic Currency Conversion (DCC), which typically applies a 4%–8% worse exchange rate.",
      },
    ],
    relatedSlugs: ["shopping-calculator", "currency-converter", "transfer-fee-calculator"],
    relatedGuideLinks: [
      { href: "/blog/how-to-budget-for-international-travel", label: "How to Budget for International Travel" },
    ],
  },
  {
    slug: "transfer-fee-calculator",
    href: "/tools/transfer-fee-calculator",
    title: "International Transfer Fee Calculator",
    shortTitle: "Transfer Fees",
    category: "Conversion",
    cardBg: "#EEE7FA",
    accentColor: "#65469A",
    previewLabel: "Fee + FX spread",
    previewValue: "$15 wire + 2% FX",
    description: "Measure the true cost of sending money abroad by combining upfront transfer fees with hidden FX spread markups.",
    seoTitle: "International Transfer Fee Calculator — Hidden FX Spread & Total Cost",
    metaDescription:
      "Calculate the total cost of an international money transfer including flat fees and hidden exchange-rate markups against the mid-market rate.",
    formulaSummary: "Delivered = (Send Amount − Upfront Fee) × Quoted Rate; Total Cost % = (Mid-Market Value − Delivered) ÷ Mid-Market Value × 100",
    exampleSummary: "Sending $1,000 with a $15 fee at a 2% worse rate than mid-market leaves $985 converted at 98%—a combined 3.47% total transfer cost.",
    faqs: [
      {
        question: "Why do 'zero-fee' transfers still cost money?",
        answer: "Providers offering zero upfront fee usually recover their margin by lowering the exchange rate they offer compared with the mid-market rate.",
      },
    ],
    relatedSlugs: ["exchange-rate-calculator", "currency-converter", "percentage-calculator"],
    relatedGuideLinks: [
      { href: "/blog/how-to-calculate-international-transfer-fees", label: "How to Calculate International Transfer Fees" },
      { href: "/blog/how-to-compare-currency-exchange-rates", label: "How to Compare Currency Exchange Rates" },
    ],
  },
  {
    slug: "percentage-calculator",
    href: "/tools/percentage-calculator",
    title: "Percentage Calculator",
    shortTitle: "Percentage",
    category: "Analysis",
    cardBg: "#F1EDDF",
    accentColor: "#79652F",
    previewLabel: "Rate markup check",
    previewValue: "278.5 → 272.0 (−2.3%)",
    description: "Compute percentage of a value, percentage change between two rates, and FX markup or discount percentages.",
    seoTitle: "Percentage Calculator — FX Markups, Percentage Change & Margins",
    metaDescription:
      "Free percentage calculator with three modes: X% of Y, percentage change between two numbers, and percentage markup/discount calculations.",
    formulaSummary: "% Change = ((New − Old) ÷ |Old|) × 100; X% of Y = (X ÷ 100) × Y",
    exampleSummary: "If a rate moves from 275.00 to 280.50, percentage change is ((280.50 − 275.00) ÷ 275.00) × 100 = +2.00%.",
    faqs: [
      {
        question: "How do I use this to check a currency markup?",
        answer: "Use Percentage Change with the mid-market rate as the baseline and your bank's quoted rate as the comparison value.",
      },
    ],
    relatedSlugs: ["exchange-rate-calculator", "transfer-fee-calculator", "inflation-calculator"],
    relatedGuideLinks: [
      { href: "/blog/understanding-currency-exchange-markups", label: "Understanding Currency Exchange Markups" },
    ],
  },
  {
    slug: "currency-comparison",
    href: "/tools/currency-comparison",
    title: "Currency Comparison Tool",
    shortTitle: "Compare",
    category: "Analysis",
    cardBg: "#FCE8E4",
    accentColor: "#9A5142",
    previewLabel: "Side-by-side",
    previewValue: "USD / BRL · ECB Trend",
    description: "Compare two currencies side by side with live mid-market conversion, inverse parity, and historical ECB charts.",
    seoTitle: "Currency Comparison Tool — Side-by-Side Rates & Historical Trends",
    metaDescription:
      "Compare two currencies side by side with live indicative mid-market rates, inverse rates, and interactive 7D–1Y ECB historical charts.",
    formulaSummary: "Pair Rate = Base→Quote; Inverse Rate = Quote→Base; Period Change = ((End − Start) ÷ Start) × 100",
    exampleSummary: "Compare USD against BRL or EUR to inspect both today's spot ratio and the 90-day high, low, and average ECB range.",
    faqs: [
      {
        question: "Why do some pairs not display a historical chart?",
        answer: "Historical charts rely on European Central Bank (Frankfurter) reference rates, which cover 30 major currencies. Unsupported pairs state this openly.",
      },
    ],
    relatedSlugs: ["currency-converter", "exchange-rate-calculator", "inflation-calculator"],
    relatedGuideLinks: [
      { href: "/blog/how-to-compare-currency-exchange-rates", label: "How to Compare Currency Exchange Rates" },
      { href: "/historical-rates", label: "Historical Exchange Rates Explorer" },
    ],
  },
  {
    slug: "shopping-calculator",
    href: "/tools/shopping-calculator",
    title: "Shopping Cost Calculator",
    shortTitle: "Shopping",
    category: "Travel & Shopping",
    cardBg: "#E7EDF0",
    accentColor: "#405C6B",
    previewLabel: "Landed cost",
    previewValue: "$120 + 2.5% card fee",
    description: "Price international online purchases in your home currency including foreign-transaction fees and import duties.",
    seoTitle: "Shopping Cost Calculator — Foreign Card Fees, Duties & Home Price",
    metaDescription:
      "Calculate the true landed cost of an international online purchase in your home currency after card foreign-transaction fees and duties.",
    formulaSummary: "Landed Foreign Cost = Item Price × (1 + Card Fee% / 100 + Duty% / 100); Home Cost = Landed × Exchange Rate",
    exampleSummary: "A $120 item with a 3% foreign card fee and 10% estimated duty totals $135.60 before converting to your local currency.",
    faqs: [
      {
        question: "Does this include local shipping or customs clearance fees?",
        answer: "Add shipping to the item price or include percentage-based customs estimates in the duty field for an accurate landed total.",
      },
    ],
    relatedSlugs: ["travel-money-calculator", "currency-converter", "percentage-calculator"],
    relatedGuideLinks: [
      { href: "/guides/currency-conversion-fees", label: "Understanding Currency Conversion Fees" },
    ],
  },
  {
    slug: "hourly-rate-calculator",
    href: "/tools/hourly-rate-calculator",
    title: "Hourly Rate Calculator",
    shortTitle: "Hourly Rate",
    category: "Income & Freelance",
    cardBg: "#E5EFFB",
    accentColor: "#24558B",
    previewLabel: "Billable target",
    previewValue: "28h/wk → $61.38/hr",
    description: "Calculate the hourly rate you need to charge global clients based on target income, expenses, taxes, and billable hours.",
    seoTitle: "Freelance Hourly Rate Calculator — Multi-Currency Rate Planner",
    metaDescription:
      "Calculate your required freelance or consulting hourly rate from target net income, annual expenses, tax reserve, and billable hours—with live FX conversion.",
    formulaSummary: "Hourly Rate = ((Target Net + Annual Expenses) ÷ (1 − Tax Rate% / 100)) ÷ (Billable Hours/Week × Working Weeks/Year)",
    exampleSummary: "Targeting $60,000 net + $6,000 expenses with a 20% tax reserve across 48 weeks × 28 billable hours requires $61.38/hour.",
    faqs: [
      {
        question: "Why use billable hours instead of 40 hours per week?",
        answer: "Client acquisition, proposals, bookkeeping, and admin time are typically unbilled. Modeling 25–30 billable hours per week prevents underpricing.",
      },
    ],
    relatedSlugs: ["freelancer-calculator", "monthly-income-calculator", "salary-converter"],
    relatedGuideLinks: [
      { href: "/blog/how-to-calculate-freelance-hourly-rate", label: "How to Calculate Your Freelance Hourly Rate" },
    ],
  },
  {
    slug: "monthly-income-calculator",
    href: "/tools/monthly-income-calculator",
    title: "Monthly Income Calculator",
    shortTitle: "Monthly Income",
    category: "Income & Freelance",
    cardBg: "#F8EDD8",
    accentColor: "#805B22",
    previewLabel: "Monthly net",
    previewValue: "$45/hr → $5,801/mo",
    description: "Break down gross and net monthly income from hourly, daily, or annual contracts and convert into your home currency.",
    seoTitle: "Monthly Income Calculator — Gross, Net & Multi-Currency Breakdown",
    metaDescription:
      "Calculate gross and net monthly income from hourly, weekly, or annual earnings with tax/deduction modeling and live currency conversion.",
    formulaSummary: "Gross Monthly = Annual Gross ÷ 12; Net Monthly = Gross Monthly × (1 − Deduction % / 100)",
    exampleSummary: "Billing $45/hr for 35 hours/week across 4.333 weeks/month equals $6,825/month gross, or $5,801.25/month after a 15% reserve.",
    faqs: [
      {
        question: "How many weeks are in an average month?",
        answer: "52 weeks ÷ 12 months equals 4.3333 weeks per month, which avoids underestimating annual income compared with multiplying by 4.",
      },
    ],
    relatedSlugs: ["salary-converter", "hourly-rate-calculator", "freelancer-calculator"],
    relatedGuideLinks: [
      { href: "/blog/how-to-calculate-salary-in-another-currency", label: "How to Calculate Your Salary in Another Currency" },
    ],
  },
  {
    slug: "inflation-calculator",
    href: "/tools/inflation-calculator",
    title: "Inflation Calculator",
    shortTitle: "Inflation",
    category: "Analysis",
    cardBg: "#F1EDDF",
    accentColor: "#79652F",
    previewLabel: "10-year compounding",
    previewValue: "4.5%/yr → −35.6% value",
    description: "Model purchasing-power erosion and future cost equivalents over time using compound annual inflation rates.",
    seoTitle: "Inflation Calculator — Compound Purchasing Power & Future Value",
    metaDescription:
      "Calculate how compound annual inflation changes purchasing power and future costs over 1 to 50 years, with currency formatting for USD, EUR, GBP, BRL, and PKR.",
    formulaSummary: "Future Equivalent Cost = Amount × (1 + r)^n; Purchasing Power in Today's Money = Amount ÷ (1 + r)^n",
    exampleSummary: "At 4% annual inflation over 10 years, $10,000 requires $14,802.44 to match today's purchasing power—a 32.4% erosion in real value.",
    faqs: [
      {
        question: "Does this calculator pull live government CPI series?",
        answer: "No—you enter your own assumed annual inflation rate so you can test custom scenarios transparently without opaque CPI assumptions.",
      },
    ],
    relatedSlugs: ["percentage-calculator", "salary-converter", "currency-comparison"],
    relatedGuideLinks: [
      { href: "/blog/what-causes-currency-fluctuations", label: "What Causes Currency Fluctuations?" },
    ],
  },
  {
    slug: "crypto-tax-calculator",
    href: "/tools/crypto-tax-calculator",
    title: "Crypto Tax Calculator",
    shortTitle: "Crypto Tax",
    category: "Analysis",
    cardBg: "#F1EDDF",
    accentColor: "#79652F",
    previewLabel: "5 tax jurisdictions",
    previewValue: "US · UK · CA · AU · DE",
    description:
      "Estimate cryptocurrency capital gains or losses, cost basis, holding-period rules, and indicative tax across 5 supported jurisdictions.",
    seoTitle: "Crypto Tax Calculator — Capital Gains & Cost Basis Estimator",
    metaDescription:
      "Estimate cryptocurrency capital gains, cost basis, transaction fees, and indicative tax for US, UK, Canada, Australia, and Germany with clear rule breakdowns.",
    formulaSummary:
      "Cost Basis = (Purchase Price × Quantity) + Buy Fee; Capital Gain/Loss = (Sale Price × Quantity − Sell Fee) − Cost Basis",
    exampleSummary:
      "Buying 1 BTC at $60,000 (+$50 fee) and selling at $75,000 (-$50 fee) after 400 days yields $14,900 long-term capital gain; at a 15% US federal LTCG rate, estimated federal tax is $2,235.",
    faqs: [
      {
        question: "Is this an official tax assessment?",
        answer:
          "No. This tool provides an indicative single-disposal estimate based on simplified statutory rules for US, UK, Canada, Australia, and Germany. Always verify your obligations with a qualified tax professional.",
      },
      {
        question: "Which jurisdictions are supported?",
        answer:
          "Currently United States (IRS), United Kingdom (HMRC), Canada (CRA), Australia (ATO), and Germany (§ 23 EStG). If your country is not listed, do not rely on another country's rules.",
      },
    ],
    relatedSlugs: ["percentage-calculator", "currency-converter", "exchange-rate-calculator"],
    relatedGuideLinks: [
      { href: "/data-sources", label: "Methodology & Data Sources" },
      { href: "/disclaimer", label: "Financial & Tax Disclaimer" },
    ],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return FINANCIAL_TOOLS.find((t) => t.slug === slug);
}

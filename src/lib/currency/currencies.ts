export interface Currency {
  code: string;
  name: string;
  symbol: string;
  country: string;
  flag: string;
  /** Extra search terms so users can find a currency by nickname. */
  keywords?: string[];
  /** Typical decimal precision for display. */
  decimals: number;
}

export const currencies: Currency[] = [
  { code: "USD", name: "United States Dollar", symbol: "$", country: "United States", flag: "🇺🇸", decimals: 2 },
  { code: "PKR", name: "Pakistani Rupee", symbol: "₨", country: "Pakistan", flag: "🇵🇰", keywords: ["Pakistani", "Rupee"], decimals: 2 },
  { code: "GBP", name: "British Pound Sterling", symbol: "£", country: "United Kingdom", flag: "🇬🇧", keywords: ["Pound", "Sterling"], decimals: 2 },
  { code: "EUR", name: "Euro", symbol: "€", country: "Eurozone", flag: "🇪🇺", decimals: 2 },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", country: "United Arab Emirates", flag: "🇦🇪", keywords: ["Dirham", "Emirati"], decimals: 2 },
  { code: "SAR", name: "Saudi Riyal", symbol: "﷼", country: "Saudi Arabia", flag: "🇸🇦", keywords: ["Riyal"], decimals: 2 },
  { code: "CAD", name: "Canadian Dollar", symbol: "$", country: "Canada", flag: "🇨🇦", decimals: 2 },
  { code: "AUD", name: "Australian Dollar", symbol: "$", country: "Australia", flag: "🇦🇺", decimals: 2 },
  { code: "INR", name: "Indian Rupee", symbol: "₹", country: "India", flag: "🇮🇳", keywords: ["Indian", "Rupee"], decimals: 2 },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", country: "China", flag: "🇨🇳", keywords: ["Yuan", "Renminbi", "RMB"], decimals: 2 },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", country: "Japan", flag: "🇯🇵", keywords: ["Yen"], decimals: 0 },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr", country: "Switzerland", flag: "🇨🇭", decimals: 2 },
  { code: "SGD", name: "Singapore Dollar", symbol: "$", country: "Singapore", flag: "🇸🇬", decimals: 2 },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "$", country: "Hong Kong", flag: "🇭🇰", decimals: 2 },
  { code: "NZD", name: "New Zealand Dollar", symbol: "$", country: "New Zealand", flag: "🇳🇿", decimals: 2 },
  { code: "BDT", name: "Bangladeshi Taka", symbol: "৳", country: "Bangladesh", flag: "🇧🇩", keywords: ["Taka"], decimals: 2 },
  { code: "TRY", name: "Turkish Lira", symbol: "₺", country: "Turkey", flag: "🇹🇷", keywords: ["Lira"], decimals: 2 },
  { code: "ZAR", name: "South African Rand", symbol: "R", country: "South Africa", flag: "🇿🇦", keywords: ["Rand"], decimals: 2 },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM", country: "Malaysia", flag: "🇲🇾", keywords: ["Ringgit"], decimals: 2 },
  { code: "THB", name: "Thai Baht", symbol: "฿", country: "Thailand", flag: "🇹🇭", keywords: ["Baht"], decimals: 2 },
  { code: "QAR", name: "Qatari Riyal", symbol: "﷼", country: "Qatar", flag: "🇶🇦", decimals: 2 },
  { code: "KWD", name: "Kuwaiti Dinar", symbol: "د.ك", country: "Kuwait", flag: "🇰🇼", keywords: ["Dinar"], decimals: 3 },
  { code: "OMR", name: "Omani Rial", symbol: "﷼", country: "Oman", flag: "🇴🇲", keywords: ["Rial"], decimals: 3 },
  { code: "SEK", name: "Swedish Krona", symbol: "kr", country: "Sweden", flag: "🇸🇪", keywords: ["Krona"], decimals: 2 },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr", country: "Norway", flag: "🇳🇴", keywords: ["Krone"], decimals: 2 },
  { code: "DKK", name: "Danish Krone", symbol: "kr", country: "Denmark", flag: "🇩🇰", decimals: 2 },
];

export const currencyList: Currency[] = currencies;

export const currencyMap: Record<string, Currency> = Object.fromEntries(
  currencyList.map((c) => [c.code, c])
);

export function getCurrency(code: string): Currency | undefined {
  return currencyMap[code?.toUpperCase()];
}

export function isValidCurrencyCode(code: string): boolean {
  return Boolean(currencyMap[code?.toUpperCase()]);
}

/** Simple relevance search across code, name and keywords. */
export function searchCurrencies(query: string): Currency[] {
  const q = query.trim().toLowerCase();
  if (!q) return currencyList;
  return currencyList.filter((c) => {
    const haystack = [c.code, c.name, c.country, ...(c.keywords || [])]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

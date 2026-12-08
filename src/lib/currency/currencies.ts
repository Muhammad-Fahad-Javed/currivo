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
  region?: "Americas" | "Europe" | "Asia-Pacific" | "Middle East" | "Africa";
}

export const currencies: Currency[] = [
  { code: "USD", name: "United States Dollar", symbol: "$", country: "United States", flag: "🇺🇸", keywords: ["Dollar", "US", "Greenback"], decimals: 2, region: "Americas" },
  { code: "PKR", name: "Pakistani Rupee", symbol: "₨", country: "Pakistan", flag: "🇵🇰", keywords: ["Pakistani", "Rupee"], decimals: 2, region: "Asia-Pacific" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", country: "Brazil", flag: "🇧🇷", keywords: ["Brazil", "Real", "Reais"], decimals: 2, region: "Americas" },
  { code: "EUR", name: "Euro", symbol: "€", country: "Eurozone", flag: "🇪🇺", keywords: ["Europe", "Euro"], decimals: 2, region: "Europe" },
  { code: "GBP", name: "British Pound Sterling", symbol: "£", country: "United Kingdom", flag: "🇬🇧", keywords: ["Pound", "Sterling", "UK"], decimals: 2, region: "Europe" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", country: "United Arab Emirates", flag: "🇦🇪", keywords: ["Dirham", "Emirati", "Dubai"], decimals: 2, region: "Middle East" },
  { code: "SAR", name: "Saudi Riyal", symbol: "﷼", country: "Saudi Arabia", flag: "🇸🇦", keywords: ["Riyal", "KSA"], decimals: 2, region: "Middle East" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", country: "India", flag: "🇮🇳", keywords: ["Indian", "Rupee"], decimals: 2, region: "Asia-Pacific" },
  { code: "CAD", name: "Canadian Dollar", symbol: "$", country: "Canada", flag: "🇨🇦", keywords: ["Loonie", "Canada"], decimals: 2, region: "Americas" },
  { code: "AUD", name: "Australian Dollar", symbol: "$", country: "Australia", flag: "🇦🇺", keywords: ["Aussie", "Australia"], decimals: 2, region: "Asia-Pacific" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", country: "China", flag: "🇨🇳", keywords: ["Yuan", "Renminbi", "RMB"], decimals: 2, region: "Asia-Pacific" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", country: "Japan", flag: "🇯🇵", keywords: ["Yen"], decimals: 0, region: "Asia-Pacific" },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr", country: "Switzerland", flag: "🇨🇭", keywords: ["Franc", "Swiss"], decimals: 2, region: "Europe" },
  { code: "SGD", name: "Singapore Dollar", symbol: "$", country: "Singapore", flag: "🇸🇬", decimals: 2, region: "Asia-Pacific" },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "$", country: "Hong Kong", flag: "🇭🇰", decimals: 2, region: "Asia-Pacific" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "$", country: "New Zealand", flag: "🇳🇿", keywords: ["Kiwi"], decimals: 2, region: "Asia-Pacific" },
  { code: "MXN", name: "Mexican Peso", symbol: "$", country: "Mexico", flag: "🇲🇽", keywords: ["Peso"], decimals: 2, region: "Americas" },
  { code: "BDT", name: "Bangladeshi Taka", symbol: "৳", country: "Bangladesh", flag: "🇧🇩", keywords: ["Taka"], decimals: 2, region: "Asia-Pacific" },
  { code: "TRY", name: "Turkish Lira", symbol: "₺", country: "Turkey", flag: "🇹🇷", keywords: ["Lira"], decimals: 2, region: "Europe" },
  { code: "ZAR", name: "South African Rand", symbol: "R", country: "South Africa", flag: "🇿🇦", keywords: ["Rand"], decimals: 2, region: "Africa" },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM", country: "Malaysia", flag: "🇲🇾", keywords: ["Ringgit"], decimals: 2, region: "Asia-Pacific" },
  { code: "THB", name: "Thai Baht", symbol: "฿", country: "Thailand", flag: "🇹🇭", keywords: ["Baht"], decimals: 2, region: "Asia-Pacific" },
  { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp", country: "Indonesia", flag: "🇮🇩", keywords: ["Rupiah"], decimals: 0, region: "Asia-Pacific" },
  { code: "PHP", name: "Philippine Peso", symbol: "₱", country: "Philippines", flag: "🇵🇭", keywords: ["Peso"], decimals: 2, region: "Asia-Pacific" },
  { code: "KRW", name: "South Korean Won", symbol: "₩", country: "South Korea", flag: "🇰🇷", keywords: ["Won"], decimals: 0, region: "Asia-Pacific" },
  { code: "PLN", name: "Polish Zloty", symbol: "zł", country: "Poland", flag: "🇵🇱", keywords: ["Zloty"], decimals: 2, region: "Europe" },
  { code: "CZK", name: "Czech Koruna", symbol: "Kč", country: "Czech Republic", flag: "🇨🇿", keywords: ["Koruna"], decimals: 2, region: "Europe" },
  { code: "HUF", name: "Hungarian Forint", symbol: "Ft", country: "Hungary", flag: "🇭🇺", keywords: ["Forint"], decimals: 2, region: "Europe" },
  { code: "RON", name: "Romanian Leu", symbol: "lei", country: "Romania", flag: "🇷🇴", keywords: ["Leu"], decimals: 2, region: "Europe" },
  { code: "ILS", name: "Israeli New Shekel", symbol: "₪", country: "Israel", flag: "🇮🇱", keywords: ["Shekel"], decimals: 2, region: "Middle East" },
  { code: "QAR", name: "Qatari Riyal", symbol: "﷼", country: "Qatar", flag: "🇶🇦", decimals: 2, region: "Middle East" },
  { code: "KWD", name: "Kuwaiti Dinar", symbol: "د.ك", country: "Kuwait", flag: "🇰🇼", keywords: ["Dinar"], decimals: 3, region: "Middle East" },
  { code: "OMR", name: "Omani Rial", symbol: "﷼", country: "Oman", flag: "🇴🇲", keywords: ["Rial"], decimals: 3, region: "Middle East" },
  { code: "SEK", name: "Swedish Krona", symbol: "kr", country: "Sweden", flag: "🇸🇪", keywords: ["Krona"], decimals: 2, region: "Europe" },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr", country: "Norway", flag: "🇳🇴", keywords: ["Krone"], decimals: 2, region: "Europe" },
  { code: "DKK", name: "Danish Krone", symbol: "kr", country: "Denmark", flag: "🇩🇰", decimals: 2, region: "Europe" },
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

/** Simple relevance search across code, name, country, and keywords. */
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

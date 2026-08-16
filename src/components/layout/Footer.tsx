import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { featuredPairs, pairSlug } from "@/lib/currency/pairs";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Tools",
    links: [
      { href: "/converter", label: "Currency Converter" },
      { href: "/freelancer-calculator", label: "Freelancer Calculator" },
      { href: "/salary-converter", label: "Salary Converter" },
      { href: "/travel-money-calculator", label: "Travel Money Calculator" },
      { href: "/shopping-currency-calculator", label: "Shopping Calculator" },
      { href: "/currency-comparison", label: "Currency Comparison" },
      { href: "/historical-rates", label: "Historical Rates" },
    ],
  },
  {
    title: "Currencies",
    links: featuredPairs.slice(0, 7).map((p) => ({
      href: `/${pairSlug(p.base, p.quote)}`,
      label: `${p.base} to ${p.quote}`,
    })),
  },
  {
    title: "Guides",
    links: [
      { href: "/guides", label: "All Guides" },
      { href: "/guides/how-currency-conversion-works", label: "How Conversion Works" },
      { href: "/guides/mid-market-exchange-rate", label: "Mid-Market Rate" },
      { href: "/guides/currency-conversion-fees", label: "Conversion Fees" },
      { href: "/guides/exchange-rate-guide", label: "Exchange Rate Guide" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Currivo" },
      { href: "/contact", label: "Contact" },
      { href: "/rates", label: "Live Rates" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Use" },
      { href: "/disclaimer", label: "Disclaimer" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <Container className="py-14">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm font-semibold text-ink">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-ink-muted hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="ledger-rule mt-12" />

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-faint">
            © 2026 Currivo. Currency data is provided for informational purposes and is not
            financial advice.
          </p>
          <p className="font-display text-lg text-ink-muted">Currivo</p>
        </div>
      </Container>
    </footer>
  );
}

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CurrivoWordmark } from "@/components/brand/CurrivoMark";
import { featuredPairs, pairSlug } from "@/lib/currency/pairs";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Tools",
    links: [
      { href: "/tools/currency-converter", label: "Currency Converter" },
      { href: "/tools/freelancer-calculator", label: "Freelancer Calculator" },
      { href: "/tools/salary-converter", label: "Salary Converter" },
      { href: "/tools/transfer-fee-calculator", label: "Transfer Fee Calculator" },
      { href: "/tools/travel-money-calculator", label: "Travel Money Calculator" },
      { href: "/tools/crypto-tax-calculator", label: "Crypto Tax Calculator" },
      { href: "/tools", label: "All 12 Tools" },
    ],
  },
  {
    title: "Currency Pairs",
    links: [
      ...featuredPairs.slice(0, 5).map((p) => ({
        href: `/convert/${pairSlug(p.base, p.quote)}`,
        label: `${p.base} to ${p.quote}`,
      })),
      { href: "/rates", label: "All Exchange Rates" },
    ],
  },
  {
    title: "Editorial",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/guides", label: "Currency Guides" },
      { href: "/historical-rates", label: "Historical Rates" },
      { href: "/data-sources", label: "Methodology" },
    ],
  },
  {
    title: "Company & Legal",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/disclaimer", label: "Disclaimer" },
      { href: "/admin", label: "Admin Portal" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="dark-section relative overflow-hidden border-t border-[#1e2025] bg-[#0b0c0e] text-white">
      <Container className="relative z-10 pt-16 pb-12 sm:pt-20">
        {/* Top Centered Brand Banner */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Clear exchange rates built for global money decisions
          </h2>
          <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-white/60 sm:text-[15px]">
            Live mid-market reference rates, historical European Central Bank charts, and practical
            financial calculators — all in one transparent platform.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium tracking-wide text-white/50">
            <span>Open Exchange Rates</span>
            <span aria-hidden="true" className="text-white/25">
              &middot;
            </span>
            <span>European Central Bank</span>
            <span aria-hidden="true" className="text-white/25">
              &middot;
            </span>
            <span>36+ Global Currencies</span>
          </div>
        </div>

        {/* Large Subtle Watermark Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none my-10 select-none text-center sm:my-12"
        >
          <span className="block bg-gradient-to-b from-white/[0.07] via-white/[0.03] to-transparent bg-clip-text text-[clamp(3.25rem,13vw,9.5rem)] font-bold leading-none tracking-tight text-transparent">
            CURRIVO
          </span>
        </div>

        {/* Bottom Multi-Column Navigation */}
        <div className="grid grid-cols-1 gap-10 border-t border-[#1e2025] pt-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link href="/" className="inline-block">
              <CurrivoWordmark dark />
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/60">
              Know Your Money&rsquo;s Value. Transparent currency conversion, indicative mid-market
              rates, and practical cross-border financial tools.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold text-white/85">{col.title}</h3>
                <ul className="mt-3.5 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-xs text-white/55 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-2 border-t border-[#1e2025] pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Currivo Exchange. Indicative mid-market rates are for
            informational use only.
          </p>
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            <Link href="/privacy-policy" className="hover:text-white/80">
              Privacy Policy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link href="/terms" className="hover:text-white/80">
              Terms of Service
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link href="/editorial-policy" className="hover:text-white/80">
              Editorial Policy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link href="/corrections-policy" className="hover:text-white/80">
              Corrections
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}

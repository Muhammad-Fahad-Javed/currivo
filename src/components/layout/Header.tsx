import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SiteSearch } from "@/components/layout/SiteSearch";

const navLinks = [
  { href: "/converter", label: "Convert" },
  { href: "/rates", label: "Rates" },
  { href: "/freelancer-calculator", label: "Tools" },
  { href: "/guides", label: "Guides" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/80">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-2 shrink-0">
          <span className="font-display text-2xl font-semibold tracking-tight text-ink">
            Currivo
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <SiteSearch />
          <Link
            href="/converter"
            className="hidden sm:inline-flex items-center rounded-sm bg-emerald px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-strong"
          >
            Open converter
          </Link>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}

function MobileMenu() {
  return (
    <details className="md:hidden relative">
      <summary
        className="list-none flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-line text-ink"
        aria-label="Open menu"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </summary>
      <nav
        aria-label="Mobile"
        className="absolute right-0 top-11 w-56 rounded-sm border border-line bg-paper-raised p-2 shadow-lg"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-sm px-3 py-2 text-sm text-ink hover:bg-emerald-tint"
          >
            {link.label}
          </Link>
        ))}
        <div className="my-1 h-px bg-line" />
        <Link href="/converter" className="block rounded-sm px-3 py-2 text-sm font-medium text-emerald-strong">
          Open converter
        </Link>
      </nav>
    </details>
  );
}

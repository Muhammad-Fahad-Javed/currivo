"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/Container";
import { CurrivoWordmark } from "@/components/brand/CurrivoMark";
import { SiteSearch, type SearchArticleItem } from "@/components/layout/SiteSearch";
import type { NavItem } from "@/lib/cms/types";

interface HeaderProps {
  navItems: NavItem[];
  articles: SearchArticleItem[];
  siteName?: string;
}

export function Header({ navItems, articles }: HeaderProps) {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface-elevated/95 backdrop-blur supports-[backdrop-filter]:bg-surface-elevated/90">
      <Container className="flex h-15 items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <CurrivoWordmark />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navItems.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.id}
                href={link.href}
                className={`relative px-3 py-2 text-sm transition-colors ${
                  active ? "font-medium text-ink" : "text-ink-secondary hover:text-ink"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-ink"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <SiteSearch articles={articles} />
          <Link
            href="/tools/currency-converter"
            className="hidden sm:inline-flex items-center rounded border border-ink bg-ink px-3.5 py-1.5 text-xs font-medium text-on-dark transition-colors hover:bg-dark"
          >
            Open Converter
          </Link>
          <button
            type="button"
            onClick={() => setOpenForPath((cur) => (cur === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded border border-border bg-surface-elevated text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="border-b border-border bg-surface-elevated lg:hidden"
          >
            <Container className="py-3">
              <nav aria-label="Mobile" className="flex flex-col divide-y divide-border">
                {navItems.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.id}
                      href={link.href}
                      className={`flex items-center justify-between py-2.5 text-sm ${
                        active ? "font-medium text-ink" : "text-ink-secondary"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs text-ink-subtle">→</span>
                    </Link>
                  );
                })}
                <div className="pt-3">
                  <Link
                    href="/tools/currency-converter"
                    className="flex w-full items-center justify-center rounded bg-ink px-4 py-2.5 text-sm font-medium text-on-dark"
                  >
                    Open Converter
                  </Link>
                </div>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import Link from "next/link";
import {
  ArrowLeftRight,
  Briefcase,
  Calculator,
  Clock,
  CreditCard,
  LineChart,
  Percent,
  Plane,
  ShoppingBag,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { FINANCIAL_TOOLS, type ToolDefinition } from "@/lib/tools/registry";

function ToolIcon({ slug, color }: { slug: string; color: string }) {
  const props = { className: "h-5 w-5 shrink-0", style: { color }, "aria-hidden": true as const };
  switch (slug) {
    case "freelancer-calculator":
      return <Briefcase {...props} />;
    case "travel-money-calculator":
      return <Plane {...props} />;
    case "salary-converter":
      return <Wallet {...props} />;
    case "transfer-fee-calculator":
      return <ArrowLeftRight {...props} />;
    case "currency-comparison":
      return <LineChart {...props} />;
    case "shopping-calculator":
      return <ShoppingBag {...props} />;
    case "exchange-rate-calculator":
    case "currency-converter":
      return <CreditCard {...props} />;
    case "percentage-calculator":
      return <Percent {...props} />;
    case "hourly-rate-calculator":
      return <Clock {...props} />;
    case "inflation-calculator":
      return <TrendingUp {...props} />;
    default:
      return <Calculator {...props} />;
  }
}

export function FinancialToolsGrid({
  tools = FINANCIAL_TOOLS,
  compact = false,
}: {
  tools?: ToolDefinition[];
  compact?: boolean;
}) {
  const trios: ToolDefinition[][] = [];
  for (let i = 0; i < tools.length; i += 3) {
    trios.push(tools.slice(i, i + 3));
  }

  const variants = [
    {
      bg: "#F2F2EF",
      minH: compact ? "min-h-[220px]" : "md:min-h-[260px]",
      border: "border border-border",
      titleColor: "#171717",
      descColor: "#707070",
      metaColor: "#707070",
      valueColor: "#171717",
      divider: "border-black/10",
    },
    {
      bg: "#0E1117",
      minH: compact ? "min-h-[220px]" : "md:min-h-[380px]",
      border: "border border-transparent",
      titleColor: "#FFFFFF",
      descColor: "rgba(255,255,255,0.75)",
      metaColor: "rgba(255,255,255,0.65)",
      valueColor: "#FFFFFF",
      divider: "border-white/15",
    },
    {
      bg: "#3B33D6",
      minH: compact ? "min-h-[220px]" : "md:min-h-[320px]",
      border: "border border-transparent",
      titleColor: "#FFFFFF",
      descColor: "rgba(255,255,255,0.82)",
      metaColor: "rgba(255,255,255,0.72)",
      valueColor: "#FFFFFF",
      divider: "border-white/20",
    },
  ];

  if (compact) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tools.map((tool, idx) => {
          const v = variants[idx % 3];
          return (
            <Link
              key={tool.slug}
              href={tool.href}
              style={{ backgroundColor: v.bg }}
              className={`group flex flex-col justify-between rounded-xl p-5 transition-transform duration-200 hover:-translate-y-0.5 ${v.border} ${v.minH}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <ToolIcon slug={tool.slug} color={v.titleColor} />
                  <span
                    className="font-mono text-[11px] font-medium"
                    style={{ color: v.metaColor }}
                  >
                    {tool.category}
                  </span>
                </div>

                <p
                  className="mt-4 font-mono text-xl font-semibold tracking-tight tabular"
                  style={{ color: v.valueColor }}
                >
                  {tool.previewValue}
                </p>
              </div>

              <div className={`mt-5 border-t pt-3 ${v.divider}`}>
                <h3
                  className="text-base font-semibold leading-snug"
                  style={{ color: v.titleColor }}
                >
                  {tool.title}
                </h3>
                <p
                  className="mt-1.5 line-clamp-2 text-xs leading-relaxed"
                  style={{ color: v.descColor }}
                >
                  {tool.description}
                </p>
                <span
                  className="mt-3 inline-block text-xs font-semibold underline-offset-4 group-hover:underline"
                  style={{ color: v.titleColor }}
                >
                  Open {tool.shortTitle} →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {trios.map((group, gIdx) => (
        <div key={gIdx} className="grid grid-cols-1 gap-5 md:grid-cols-3 md:items-end">
          {group.map((tool, idx) => {
            const v = variants[idx % 3];
            return (
              <Link
                key={tool.slug}
                href={tool.href}
                style={{ backgroundColor: v.bg }}
                className={`group flex flex-col justify-between rounded-xl p-7 transition-transform duration-200 hover:-translate-y-1 ${v.border} ${v.minH}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <ToolIcon slug={tool.slug} color={v.titleColor} />
                    <span
                      className="font-mono text-xs font-medium"
                      style={{ color: v.metaColor }}
                    >
                      {tool.category}
                    </span>
                  </div>

                  <p
                    className="mt-5 font-mono text-2xl font-semibold tracking-tight tabular sm:text-[1.65rem]"
                    style={{ color: v.valueColor }}
                  >
                    {tool.previewValue}
                  </p>
                </div>

                <div className={`mt-8 border-t pt-4 ${v.divider}`}>
                  <h3
                    className="text-lg font-semibold leading-snug"
                    style={{ color: v.titleColor }}
                  >
                    {tool.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: v.descColor }}
                  >
                    {tool.description}
                  </p>
                  <span
                    className="mt-4 inline-block text-xs font-semibold group-hover:underline underline-offset-4"
                    style={{ color: v.titleColor }}
                  >
                    Open {tool.shortTitle} →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );
}

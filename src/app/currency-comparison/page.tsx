import { permanentRedirect } from "next/navigation";
export default function LegacyComparisonRedirect() {
  permanentRedirect("/tools/currency-comparison");
}

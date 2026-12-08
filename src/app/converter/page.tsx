import { permanentRedirect } from "next/navigation";
export default function LegacyConverterRedirect() {
  permanentRedirect("/tools/currency-converter");
}

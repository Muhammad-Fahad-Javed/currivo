import { permanentRedirect } from "next/navigation";
export default function LegacySalaryRedirect() {
  permanentRedirect("/tools/salary-converter");
}

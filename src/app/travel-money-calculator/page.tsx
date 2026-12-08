import { permanentRedirect } from "next/navigation";
export default function LegacyTravelRedirect() {
  permanentRedirect("/tools/travel-money-calculator");
}

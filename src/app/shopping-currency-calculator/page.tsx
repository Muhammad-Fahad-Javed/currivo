import { permanentRedirect } from "next/navigation";
export default function LegacyShoppingRedirect() {
  permanentRedirect("/tools/shopping-calculator");
}

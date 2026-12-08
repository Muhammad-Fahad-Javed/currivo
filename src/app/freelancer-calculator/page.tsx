import { permanentRedirect } from "next/navigation";
export default function LegacyFreelancerRedirect() {
  permanentRedirect("/tools/freelancer-calculator");
}

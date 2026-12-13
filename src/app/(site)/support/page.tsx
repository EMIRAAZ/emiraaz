import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";
import { helpAndSupport } from "@/data/legal/support";

export const metadata = legalMetadata(helpAndSupport);

export default function SupportPage() {
  return <LegalPage doc={helpAndSupport} eyebrow="Support" />;
}

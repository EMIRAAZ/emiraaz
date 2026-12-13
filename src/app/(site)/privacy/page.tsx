import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/data/legal/privacy";

export const metadata = legalMetadata(privacyPolicy);

export default function PrivacyPage() {
  return <LegalPage doc={privacyPolicy} eyebrow="Legal" />;
}

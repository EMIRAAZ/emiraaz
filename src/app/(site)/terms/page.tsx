import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";
import { termsOfUse } from "@/data/legal/terms";

export const metadata = legalMetadata(termsOfUse);

export default function TermsPage() {
  return <LegalPage doc={termsOfUse} eyebrow="Legal" />;
}

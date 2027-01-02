import LegalView, { legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("tl", "privacy");

export default function Page() {
  return <LegalView lang="tl" page="privacy" />;
}

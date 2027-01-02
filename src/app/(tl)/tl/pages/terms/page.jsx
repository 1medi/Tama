import LegalView, { legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("tl", "terms");

export default function Page() {
  return <LegalView lang="tl" page="terms" />;
}

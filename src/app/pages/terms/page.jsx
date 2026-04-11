import Box from "@/components/box";
import { store } from "@/data/store";

export const metadata = { title: "Terms of Use | Tama Supermarket" };

export default function TermsPage() {
  return (
    <Box as="h1" title="Terms of Use">
      <div className="tm-legal">
        <p>By using the Tama Supermarket website, you agree to the following terms.</p>
        <h2>Content Usage</h2>
        <p>All content on this website belongs to Tama Supermarket and may not be reused without permission.</p>
        <h2>Product Information</h2>
        <p>Product availability and pricing may change at any time.</p>
        <h2>External Links</h2>
        <p>We are not responsible for third-party platforms such as Instagram or Google Maps.</p>
        <h2>Limitation of Liability</h2>
        <p>We are not responsible for any damages from use of this website.</p>
        <h2>Changes to Terms</h2>
        <p>These terms may be updated at any time.</p>
        <h2>Contact</h2>
        <p>{store.email}</p>
      </div>
    </Box>
  );
}

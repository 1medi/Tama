import Box from "@/components/box";
import { store } from "@/data/store";

export const metadata = { title: "Privacy Policy | Tama Supermarket" };

export default function PrivacyPage() {
  return (
    <Box as="h1" title="Privacy Policy">
      <div className="tm-legal">
        <p>At Tama Supermarket, we respect your privacy and are committed to protecting your personal information.</p>
        <h2>Information We Collect</h2>
        <p>We may collect basic information such as your name, phone number, email address, or messages when you contact us.</p>
        <h2>How We Use Your Information</h2>
        <ul>
          <li>Respond to inquiries</li>
          <li>Provide product information</li>
          <li>Improve our services</li>
        </ul>
        <h2>Sharing Your Information</h2>
        <p>We do not sell or share your information unless required by law.</p>
        <h2>Cookies</h2>
        <p>Our website may use basic cookies to improve your experience.</p>
        <h2>Contact</h2>
        <p>{store.email}</p>
      </div>
    </Box>
  );
}

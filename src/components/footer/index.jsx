import Link from "next/link";
import { store } from "@/data/store";

export default function Footer() {
  return (
    <footer className="tm-footer">
      <nav aria-label="Footer">
        <Link href="/">Home</Link> | <Link href="/pages/products">Products</Link> |{" "}
        <Link href="/#about">About</Link> | <Link href="/#contact">Contact</Link> |{" "}
        <Link href="/#faq">FAQ</Link> | <Link href="/pages/privacy">Privacy Policy</Link> |{" "}
        <Link href="/pages/terms">Terms of Use</Link>
      </nav>
      <p>© 2017 Tama Supermarket LTD. All Rights Reserved. {store.address}</p>
    </footer>
  );
}

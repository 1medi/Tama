import Link from "next/link";
import Shell from "@/views/shell";

export { viewport } from "@/views/shell";

export const metadata = {
  title: "Page not found | Tama Supermarket",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Shell lang="en">
      <div className="tm-gameover">
        <h1>GAME OVER</h1>
        <p>404: that page doesn&apos;t exist or has moved.</p>
        <p lang="tl">Wala na o nailipat na ang pahinang ito.</p>
        <Link href="/" className="tm-btn tm-btn-big">Continue? Back to Home</Link>
      </div>
    </Shell>
  );
}

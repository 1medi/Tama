import Link from "next/link";

export default function NotFound() {
  return (
    <div className="tm-gameover">
      <h1>GAME OVER</h1>
      <p>404: that page doesn&apos;t exist or has moved.</p>
      <Link href="/" className="tm-btn tm-btn-big">Continue? Back to Home</Link>
    </div>
  );
}
